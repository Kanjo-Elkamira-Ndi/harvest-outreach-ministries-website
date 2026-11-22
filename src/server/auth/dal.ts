import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "@/generated/prisma/enums";
import { hasRole } from "@/lib/roles";
import { LOGIN_PATH, SESSION_COOKIE } from "./constants";
import { validateSessionToken, type ValidSession } from "./session";

/**
 * Data Access Layer — the single enforcement point for authentication and
 * authorization. Every admin page, admin query and admin Server Action must
 * call one of these; src/proxy.ts is only an optimistic UX redirect.
 *
 * `cache` dedupes the lookup within one request. Nothing here uses
 * "use cache": an authenticated result must never outlive a revoked session.
 */

export const getSession = cache(async (): Promise<ValidSession | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return validateSessionToken(token);
});

export async function getCurrentUser() {
  return (await getSession())?.user ?? null;
}

/** Redirects to sign-in when there is no valid session. */
export async function requireSession(): Promise<ValidSession> {
  const session = await getSession();
  if (!session) redirect(LOGIN_PATH);
  return session;
}

export async function requireUser() {
  return (await requireSession()).user;
}

/** Thrown by data functions and actions when the role is insufficient. */
export class AuthorizationError extends Error {
  constructor(message = "You do not have permission to do that.") {
    super(message);
    this.name = "AuthorizationError";
  }
}

/** For data functions and Server Actions: throws when the role is not allowed. */
export async function requireRole(allowed: readonly Role[]) {
  const user = await requireUser();
  if (!hasRole(user.role, allowed)) throw new AuthorizationError();
  return user;
}

/** For pages: returns the user plus whether they may view the page. */
export async function authorizePage(allowed: readonly Role[]) {
  const user = await requireUser();
  return { user, allowed: hasRole(user.role, allowed) };
}
