import "server-only";
import { db } from "@/server/db/client";
import { requireUser } from "@/server/auth/dal";
import { atLeast } from "@/lib/roles";
import { churchToday } from "@/lib/dates";

export type DashboardTile = { label: string; value: number; note: string; href: string };

/**
 * Dashboard counts for the signed-in user. Counts that relate to personal
 * data (registrations, messages) are only computed for ADMIN and above, at
 * the data layer — not merely hidden in the UI (NFR-22).
 */
export async function getDashboardTiles(): Promise<DashboardTile[]> {
  const user = await requireUser();
  const today = churchToday();
  const [published, upcoming, activeSlides, branches] = await Promise.all([
    db.event.count({ where: { status: "PUBLISHED" } }),
    db.event.count({ where: { status: "PUBLISHED", OR: [{ endDate: null }, { endDate: { gte: today } }] } }),
    db.carouselSlide.count({ where: { status: "ACTIVE" } }),
    db.branch.count({ where: { status: "ACTIVE" } }),
  ]);
  const tiles: DashboardTile[] = [
    { label: "Upcoming events", value: upcoming, note: `${published} published in total`, href: "/admin/events" },
    { label: "Active slides", value: activeSlides, note: "On the homepage carousel", href: "/admin/slides" },
    { label: "Active branches", value: branches, note: "Shown on Our Branches", href: "/admin/branches" },
  ];
  if (atLeast(user.role, "ADMIN")) {
    const [registrations, newMessages] = await Promise.all([
      db.registration.count(),
      db.contactMessage.count({ where: { status: "NEW" } }),
    ]);
    tiles.splice(
      1,
      0,
      { label: "Registrations", value: registrations, note: "All programmes", href: "/admin/registrations" },
      { label: "New messages", value: newMessages, note: "Awaiting a reply", href: "/admin/messages" },
    );
  }
  return tiles;
}

/** The signed-in user's own account details and session overview. */
export async function getAccountOverview() {
  const user = await requireUser();
  const row = await db.user.findUniqueOrThrow({
    where: { id: user.id },
    select: {
      fullName: true,
      email: true,
      role: true,
      mustChangePassword: true,
      lastLoginAt: true,
      createdAt: true,
      _count: { select: { sessions: { where: { expiresAt: { gt: new Date() } } } } },
    },
  });
  return { ...row, activeSessions: row._count.sessions };
}
