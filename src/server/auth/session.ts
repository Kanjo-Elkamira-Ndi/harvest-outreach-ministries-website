import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { db } from "@/server/db/client";
import type { Role } from "@/generated/prisma/enums";
import { SESSION_IDLE_MS, SESSION_MAX_MS, SESSION_RENEW_THRESHOLD_MS } from "./constants";

/**
 * Server-side sessions (docs/ARCHITECTURE.md → Authentication).
 * The browser holds a random 256-bit token; the database stores only its
 * SHA-256, so a leaked sessions table cannot be replayed.
 */

export type SessionUser = {
  id: string;
  fullName: string;
  email: string;
  role: Role;
};

export type ValidSession = {
  sessionId: string;
  expiresAt: Date;
  user: SessionUser;
};

export function generateSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string, userAgent: string | null) {
  const token = generateSessionToken();
  const now = Date.now();
  const session = await db.session.create({
    data: {
      id: hashToken(token),
      userId,
      expiresAt: new Date(now + SESSION_IDLE_MS),
      userAgent: userAgent?.slice(0, 512) ?? null,
    },
  });
  return { token, session };
}

/**
 * Validates a cookie token. Returns null (and cleans up) when the session is
 * unknown, idle-expired, past its absolute lifetime, or the user is disabled.
 * Extends the idle window on activity, never beyond the absolute cap.
 */
export async function validateSessionToken(token: string): Promise<ValidSession | null> {
  if (!token || token.length > 128) return null;
  const id = hashToken(token);
  const row = await db.session.findUnique({
    where: { id },
    select: {
      id: true,
      expiresAt: true,
      createdAt: true,
      user: { select: { id: true, fullName: true, email: true, role: true, isActive: true } },
    },
  });
  if (!row) return null;

  const now = Date.now();
  const absoluteEnd = row.createdAt.getTime() + SESSION_MAX_MS;
  if (row.expiresAt.getTime() <= now || absoluteEnd <= now || !row.user.isActive) {
    await db.session.delete({ where: { id } }).catch(() => undefined);
    return null;
  }

  let expiresAt = row.expiresAt;
  if (expiresAt.getTime() - now < SESSION_RENEW_THRESHOLD_MS) {
    expiresAt = new Date(Math.min(now + SESSION_IDLE_MS, absoluteEnd));
    await db.session.update({ where: { id }, data: { expiresAt } }).catch(() => undefined);
  }

  const { id: userId, fullName, email, role } = row.user;
  return { sessionId: id, expiresAt, user: { id: userId, fullName, email, role } };
}

export async function invalidateSession(sessionId: string) {
  await db.session.deleteMany({ where: { id: sessionId } });
}

/** Signs a user out everywhere except (optionally) the current session. */
export async function invalidateUserSessions(userId: string, exceptSessionId?: string) {
  await db.session.deleteMany({
    where: { userId, ...(exceptSessionId ? { NOT: { id: exceptSessionId } } : {}) },
  });
}

/** Housekeeping: remove expired rows. Cheap thanks to the expires_at index. */
export async function deleteExpiredSessions() {
  await db.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
}
