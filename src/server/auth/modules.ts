import "server-only";
import type { Role } from "@/generated/prisma/enums";
import { adminModules, type AdminModuleSlug } from "@/config/admin-navigation";
import { hasRole } from "@/lib/roles";
import { authorizePage, requireRole } from "./dal";

/**
 * Module-level authorization. The role lists live in admin-navigation.ts so
 * the sidebar and the server can never drift apart. Pages must still call one
 * of these themselves (layouts are not re-rendered on client navigation).
 */
export function moduleDefinition(slug: AdminModuleSlug) {
  const mod = adminModules.find((m) => m.slug === slug);
  if (!mod) throw new Error(`Unknown admin module: ${slug}`);
  return mod;
}

export function moduleRoles(slug: AdminModuleSlug): readonly Role[] {
  return moduleDefinition(slug).roles;
}

/** For Server Actions and data functions: throws when the role is not allowed. */
export async function requireAdminModule(slug: AdminModuleSlug) {
  return requireRole(moduleRoles(slug));
}

/** For pages: returns the user plus whether they may view the module. */
export async function authorizeAdminModule(slug: AdminModuleSlug) {
  return authorizePage(moduleRoles(slug));
}

/** True when the signed-in role may use the module (used for conditional links). */
export function canUseModule(role: Role, slug: AdminModuleSlug): boolean {
  return hasRole(role, moduleRoles(slug));
}
