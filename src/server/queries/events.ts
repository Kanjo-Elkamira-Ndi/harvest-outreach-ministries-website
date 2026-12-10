import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/server/db/client";
import { CacheTags } from "@/server/cache-tags";
import { churchToday } from "@/lib/dates";
import type { Prisma } from "@/generated/prisma/client";

const listSelect = {
  id: true,
  slug: true,
  title: true,
  titleFr: true,
  theme: true,
  themeFr: true,
  summary: true,
  kind: true,
  startDate: true,
  endDate: true,
  timeLabel: true,
  venue: true,
  imageUrl: true,
  imageAlt: true,
  isFeatured: true,
  registrationOpen: true,
  parent: { select: { slug: true, title: true } },
  programs: {
    where: { status: "PUBLISHED" },
    orderBy: [{ displayOrder: "asc" }, { startDate: "asc" }],
    select: { id: true, slug: true, title: true, timeLabel: true, registrationOpen: true },
  },
} satisfies Prisma.EventSelect;

type EventRowPayload = Prisma.EventGetPayload<{ select: typeof listSelect }>;
export type EventListItem = EventRowPayload & {
  /** Started, and either ongoing (no end date) or not yet ended. */
  inSession: boolean;
};

/** Adds derived, clock-dependent fields. Only call inside a cache scope. */
function withStatus(e: EventRowPayload): EventListItem {
  const today = churchToday();
  return { ...e, inSession: e.startDate <= today && (!e.endDate || e.endDate >= today) };
}

/** Published events that have not ended (FR-13). Ongoing events have no end date. */
function upcomingWhere(): Prisma.EventWhereInput {
  return {
    status: "PUBLISHED",
    OR: [{ endDate: null }, { endDate: { gte: churchToday() } }],
  };
}

/** Top-level upcoming events; sub-programs are nested under their parent. */
export async function getUpcomingEvents(limit?: number): Promise<EventListItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.events);
  const rows = await db.event.findMany({
    where: { ...upcomingWhere(), parentId: null },
    orderBy: [{ isFeatured: "desc" }, { startDate: "asc" }, { displayOrder: "asc" }],
    select: listSelect,
    take: limit,
  });
  return rows.map(withStatus);
}

/** The single headline programme for the homepage feature (FR-10). */
export async function getFeaturedEvent(): Promise<EventListItem | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.events);
  const row = await db.event.findFirst({
    where: { ...upcomingWhere(), parentId: null, isFeatured: true },
    orderBy: { startDate: "asc" },
    select: listSelect,
  });
  return row ? withStatus(row) : null;
}

export async function getEventBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.events, `${CacheTags.events}:${slug}`);
  const event = await db.event.findFirst({
    where: { slug, status: { in: ["PUBLISHED", "COMPLETED"] } },
    select: {
      ...listSelect,
      description: true,
      speakers: true,
      status: true,
    },
  });
  if (!event) return null;
  // Computed inside the cache scope so pages never read the clock while rendering.
  return { ...event, hasEnded: event.endDate ? event.endDate < churchToday() : false };
}

export async function getPublishedEventSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.events);
  try {
    const rows = await db.event.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true },
    });
    return rows.map((r) => r.slug);
  } catch {
    // Neon can briefly drop a connection while waking. An empty list is safe
    // here: unknown event pages are rendered on demand instead of failing the
    // whole build, and the cache refreshes on the normal `hours` cadence.
    return [];
  }
}

/**
 * Registrable programmes: upcoming published events that have no
 * sub-programmes of their own (FR-18). Used by the homepage list and,
 * later, the registration form's event dropdown.
 */
export async function getUpcomingProgrammes(limit?: number): Promise<EventListItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.events);
  const rows = await db.event.findMany({
    where: { ...upcomingWhere(), programs: { none: { status: "PUBLISHED" } } },
    orderBy: [{ startDate: "asc" }, { displayOrder: "asc" }],
    select: listSelect,
    take: limit,
  });
  return rows.map(withStatus);
}
