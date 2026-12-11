import "server-only";
import type {
  AttendanceType,
  Prisma,
  RegistrationStatus,
} from "@/generated/prisma/client";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export type AdminRegistrationFilters = {
  q?: string;
  eventId?: string;
  status?: RegistrationStatus | "ALL";
  attendance?: AttendanceType | "ALL";
  page?: number;
  pageSize?: number;
  takeAll?: boolean;
};

function whereFor(filters: AdminRegistrationFilters): Prisma.RegistrationWhereInput {
  const where: Prisma.RegistrationWhereInput = {};
  if (filters.q) {
    where.OR = [
      { referenceNumber: { contains: filters.q, mode: "insensitive" } },
      { fullName: { contains: filters.q, mode: "insensitive" } },
      { email: { contains: filters.q, mode: "insensitive" } },
      { phoneNumber: { contains: filters.q, mode: "insensitive" } },
    ];
  }
  if (filters.eventId) where.eventId = filters.eventId;
  if (filters.status && filters.status !== "ALL") where.status = filters.status;
  if (filters.attendance && filters.attendance !== "ALL") where.attendanceType = filters.attendance;
  return where;
}

const listSelect = {
  id: true,
  referenceNumber: true,
  fullName: true,
  email: true,
  phoneNumber: true,
  attendanceType: true,
  status: true,
  registeredAt: true,
  event: { select: { id: true, title: true, slug: true } },
} satisfies Prisma.RegistrationSelect;

export async function getAdminRegistrations(filters: AdminRegistrationFilters) {
  await requireAdminModule("registrations");
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  const where = whereFor(filters);

  const [rows, total, confirmed] = await Promise.all([
    db.registration.findMany({
      where,
      orderBy: { registeredAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: listSelect,
    }),
    db.registration.count({ where }),
    db.registration.count({ where: { ...where, status: "CONFIRMED" } }),
  ]);

  return { rows, total, confirmed, page, pageCount: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function getAdminRegistration(id: string) {
  await requireAdminModule("registrations");
  return db.registration.findUnique({
    where: { id },
    include: {
      event: { select: { id: true, title: true, slug: true, startDate: true, endDate: true, venue: true } },
      cancelledBy: { select: { id: true, fullName: true } },
    },
  });
}

/** Rows for CSV export, capped so one request cannot exhaust server memory. */
export async function getRegistrationsForExport(filters: AdminRegistrationFilters, max = 5_000) {
  await requireAdminModule("registrations");
  return db.registration.findMany({
    where: whereFor(filters),
    orderBy: { registeredAt: "desc" },
    take: max,
    select: listSelect,
  });
}

export async function getRegistrationEventOptions() {
  await requireAdminModule("registrations");
  return db.event.findMany({
    where: { registrations: { some: {} } },
    orderBy: [{ startDate: "desc" }],
    select: { id: true, title: true },
  });
}
