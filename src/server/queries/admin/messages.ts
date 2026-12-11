import "server-only";
import type { MessageReason, MessageStatus, Prisma } from "@/generated/prisma/client";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export type AdminMessageFilters = {
  q?: string;
  status?: MessageStatus | "ALL";
  reason?: MessageReason | "ALL";
  page?: number;
  pageSize?: number;
};

function whereFor(filters: AdminMessageFilters): Prisma.ContactMessageWhereInput {
  const where: Prisma.ContactMessageWhereInput = {};
  if (filters.q) {
    where.OR = [
      { name: { contains: filters.q, mode: "insensitive" } },
      { email: { contains: filters.q, mode: "insensitive" } },
      { subject: { contains: filters.q, mode: "insensitive" } },
      { message: { contains: filters.q, mode: "insensitive" } },
    ];
  }
  if (filters.status && filters.status !== "ALL") where.status = filters.status;
  if (filters.reason && filters.reason !== "ALL") where.reason = filters.reason;
  return where;
}

export async function getAdminMessages(filters: AdminMessageFilters) {
  await requireAdminModule("messages");
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  const where = whereFor(filters);

  const [rows, total, unread] = await Promise.all([
    db.contactMessage.findMany({
      where,
      orderBy: [{ status: "asc" }, { submittedAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        name: true,
        email: true,
        subject: true,
        reason: true,
        status: true,
        submittedAt: true,
      },
    }),
    db.contactMessage.count({ where }),
    db.contactMessage.count({ where: { status: "NEW" } }),
  ]);

  return { rows, total, unread, page, pageCount: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function getAdminMessage(id: string) {
  await requireAdminModule("messages");
  return db.contactMessage.findUnique({ where: { id } });
}

export async function getMessageReasonCounts() {
  await requireAdminModule("messages");
  return db.contactMessage.groupBy({
    by: ["reason"],
    _count: { _all: true },
  });
}
