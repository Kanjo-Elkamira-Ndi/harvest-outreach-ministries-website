import type { Role } from "@/generated/prisma/enums";

/**
 * Admin modules (SRS §2.2, §5.3 Administration). `roles` drives both the
 * sidebar and — from Phase 2 — server-side authorization checks.
 */
export const adminModules = [
  { slug: "events", label: "Events", icon: "CalendarDays", roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"], srs: "FR-14" },
  { slug: "registrations", label: "Registrations", icon: "Ticket", roles: ["SUPER_ADMIN", "ADMIN"], srs: "FR-26" },
  { slug: "announcements", label: "Announcements", icon: "Megaphone", roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"], srs: "§7.2" },
  { slug: "slides", label: "Carousel slides", icon: "GalleryHorizontal", roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"], srs: "FR-51" },
  { slug: "branches", label: "Branches & services", icon: "Church", roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"], srs: "FR-58, FR-65" },
  { slug: "messages", label: "Contact messages", icon: "Inbox", roles: ["SUPER_ADMIN", "ADMIN"], srs: "§7.2" },
  { slug: "subscribers", label: "Launch sign-ups", icon: "BellRing", roles: ["SUPER_ADMIN", "ADMIN"], srs: "FR-64" },
  { slug: "users", label: "Administrators", icon: "ShieldCheck", roles: ["SUPER_ADMIN"], srs: "Table 1" },
] as const satisfies readonly { slug: string; label: string; icon: string; roles: readonly Role[]; srs: string }[];

export type AdminModuleSlug = (typeof adminModules)[number]["slug"];
