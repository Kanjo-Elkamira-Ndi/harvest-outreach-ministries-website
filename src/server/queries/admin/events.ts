import "server-only";
import type { EventStatus, Prisma } from "@/generated/prisma/client";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

/** Admin event reads. Never cached: staff must see their own writes at once. */

export type AdminEventFilters = {
  q?: string;
  status?: EventStatus | "ALL";
  page?: number;
  pageSize?: number;
};

export async function getAdminEvents({ q, status, page = 1, pageSize = 20 }: AdminEventFilters) {
  await requireAdminModule("events");

  const where: Prisma.EventWhereInput = {};
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { slug: { contains: q, mode: "insensitive" } },
      { theme: { contains: q, mode: "insensitive" } },
      { venue: { contains: q, mode: "insensitive" } },
    ];
  }
  if (status && status !== "ALL") where.status = status;

  const [rows, total] = await Promise.all([
    db.event.findMany({
      where,
      orderBy: [{ startDate: "desc" }, { displayOrder: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        slug: true,
        title: true,
        theme: true,
        kind: true,
        status: true,
        startDate: true,
        endDate: true,
        isFeatured: true,
        registrationOpen: true,
        capacity: true,
        parent: { select: { id: true, title: true } },
        _count: { select: { registrations: true, programs: true } },
      },
    }),
    db.event.count({ where }),
  ]);

  return { rows, total, pageCount: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function getAdminEvent(id: string) {
  await requireAdminModule("events");
  return db.event.findUnique({
    where: { id },
    include: {
      parent: { select: { id: true, title: true } },
      programs: {
        select: { id: true, title: true, slug: true, status: true, registrationOpen: true },
        orderBy: [{ displayOrder: "asc" }, { startDate: "asc" }],
      },
      _count: { select: { registrations: true } },
    },
  });
}

export async function getEventParentOptions(excludeId?: string) {
  await requireAdminModule("events");
  return db.event.findMany({
    where: { parentId: null, ...(excludeId ? { id: { not: excludeId } } : {}) },
    orderBy: [{ startDate: "desc" }],
    select: { id: true, title: true, startDate: true },
  });
}

/** Compact event list used by the registration filters and slide link picker. */
export async function getEventOptions() {
  await requireAdminModule("events");
  return db.event.findMany({
    orderBy: [{ startDate: "desc" }],
    select: { id: true, title: true, startDate: true },
  });
}
