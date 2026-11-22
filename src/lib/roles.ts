import type { Role } from "@/generated/prisma/enums";

/**
 * Role model (docs/ARCHITECTURE.md → Authentication):
 *   SUPER_ADMIN ⊃ ADMIN ⊃ EDITOR
 * EDITOR manages public content only and can never see personal data
 * (registrations, messages, subscribers) — SRS NFR-22.
 */
const RANK: Record<Role, number> = { EDITOR: 1, ADMIN: 2, SUPER_ADMIN: 3 };

export const ROLE_LABEL: Record<Role, string> = {
  SUPER_ADMIN: "Super administrator",
  ADMIN: "Administrator",
  EDITOR: "Editor",
};

/** True when `role` is listed explicitly in `allowed`. */
export function hasRole(role: Role, allowed: readonly Role[]): boolean {
  return allowed.includes(role);
}

/** True when `role` is at least `minimum` in the hierarchy. */
export function atLeast(role: Role, minimum: Role): boolean {
  return RANK[role] >= RANK[minimum];
}

/**
 * Only same-site admin paths are accepted as post-login destinations, which
 * prevents open redirects ("//evil.com", "https://…", "/\\evil.com").
 */
export function safeAdminRedirect(next: unknown): string {
  if (typeof next !== "string") return "/admin";
  if (!next.startsWith("/admin") || next.startsWith("//") || next.includes("\\") || next.includes("://")) {
    return "/admin";
  }
  if (next.startsWith("/admin/login")) return "/admin";
  return next;
}
