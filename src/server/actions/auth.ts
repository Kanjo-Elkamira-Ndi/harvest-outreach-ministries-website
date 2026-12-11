"use server";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/server/db/client";
import { changePasswordSchema, loginSchema, type FormState } from "@/schemas/auth";
import { safeAdminRedirect } from "@/lib/roles";
import { clientIp, userAgent } from "@/server/request";
import { rateLimit, resetRateLimit } from "@/server/rate-limit";
import { hashPassword, verifyAgainstDummy, verifyPassword } from "@/server/auth/password";
import {
  createSession,
  deleteExpiredSessions,
  invalidateSession,
  invalidateUserSessions,
} from "@/server/auth/session";
import { getSession, requireSession } from "@/server/auth/dal";
import { LOGIN_PATH, SESSION_COOKIE, SESSION_COOKIE_SECURE, SESSION_MAX_MS } from "@/server/auth/constants";

/**
 * Authentication Server Actions. Next.js rejects cross-origin Server Action
 * calls (Origin/Host check), which covers CSRF; every action still
 * re-validates input and re-reads the session itself.
 */

const MINUTE = 60_000;
const GENERIC_LOGIN_ERROR = "That email and password combination isn’t recognised.";

function fieldErrors<T extends string>(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Partial<Record<T, string>> = {};
  for (const issue of issues) {
    const key = String(issue.path[0]) as T;
    out[key] ??= issue.message;
  }
  return out;
}

/** Rate-limit keys never store raw email addresses. */
function emailKey(email: string) {
  return createHash("sha256").update(email).digest("hex").slice(0, 32);
}

function minutesUntil(date: Date) {
  return Math.max(1, Math.ceil((date.getTime() - Date.now()) / MINUTE));
}

export async function login(
  _prev: FormState<"email" | "password">,
  formData: FormData,
): Promise<FormState<"email" | "password">> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<"email" | "password">(parsed.error.issues) };
  }

  const email = parsed.data.email.toLowerCase();
  const ip = await clientIp();
  const account = emailKey(email);

  // Per IP (spraying many accounts), per account+IP (guessing one account),
  // per account overall (distributed guessing) — without letting one
  // attacker lock an administrator out from everywhere.
  const limits = await Promise.all([
    rateLimit(`login:ip:${ip}`, 30, 15 * MINUTE),
    rateLimit(`login:acct-ip:${account}:${ip}`, 5, 15 * MINUTE),
    rateLimit(`login:acct:${account}`, 50, 60 * MINUTE),
  ]);
  const blocked = limits.find((l) => !l.ok);
  if (blocked) {
    const mins = minutesUntil(blocked.resetAt);
    return {
      status: "error",
      message: `Too many sign-in attempts. Try again in ${mins} minute${mins === 1 ? "" : "s"}.`,
    };
  }

  const user = await db.user.findUnique({
    where: { email },
    select: { id: true, passwordHash: true, isActive: true, mustChangePassword: true },
  });
  const valid = user
    ? await verifyPassword(user.passwordHash, parsed.data.password)
    : await verifyAgainstDummy(parsed.data.password);

  if (!user || !valid || !user.isActive) {
    return { status: "error", message: GENERIC_LOGIN_ERROR };
  }

  await resetRateLimit(`login:acct-ip:${account}:${ip}`);
  const { token } = await createSession(user.id, await userAgent());
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await deleteExpiredSessions().catch(() => undefined);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: SESSION_COOKIE_SECURE,
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(SESSION_MAX_MS / 1000),
  });

  // Accounts created by an administrator choose their own password first.
  if (user.mustChangePassword) redirect("/admin/account?change=1");
  redirect(safeAdminRedirect(formData.get("next")));
}

export async function logout(): Promise<void> {
  const session = await getSession();
  if (session) await invalidateSession(session.sessionId);
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/", secure: SESSION_COOKIE_SECURE });
  redirect(`${LOGIN_PATH}?signed-out=1`);
}

type PasswordField = "currentPassword" | "newPassword" | "confirmPassword";

export async function changePassword(
  _prev: FormState<PasswordField>,
  formData: FormData,
): Promise<FormState<PasswordField>> {
  const session = await requireSession();
  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<PasswordField>(parsed.error.issues) };
  }

  const limit = await rateLimit(`password:${session.user.id}`, 5, 15 * MINUTE);
  if (!limit.ok) {
    return { status: "error", message: "Too many attempts. Try again in a few minutes." };
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { passwordHash: true },
  });
  if (!user || !(await verifyPassword(user.passwordHash, parsed.data.currentPassword))) {
    return { status: "error", fieldErrors: { currentPassword: "Your current password is incorrect." } };
  }

  await db.user.update({
    where: { id: session.user.id },
    data: {
      passwordHash: await hashPassword(parsed.data.newPassword),
      mustChangePassword: false,
    },
  });
  // Any other device signed in with the old password is signed out.
  await invalidateUserSessions(session.user.id, session.sessionId);
  await resetRateLimit(`password:${session.user.id}`);

  return { status: "success", message: "Password changed. Other devices have been signed out." };
}
