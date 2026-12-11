import "server-only";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export async function getAdminSubscribers({ page = 1, pageSize = 50 }: { page?: number; pageSize?: number } = {}) {
  await requireAdminModule("subscribers");
  const [rows, total] = await Promise.all([
    db.notifySubscriber.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        name: true,
        email: true,
        whatsapp: true,
        createdAt: true,
        branch: { select: { id: true, name: true, city: true } },
      },
    }),
    db.notifySubscriber.count(),
  ]);
  return { rows, total, page, pageCount: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function getSubscribersForExport(max = 5_000) {
  await requireAdminModule("subscribers");
  return db.notifySubscriber.findMany({
    orderBy: { createdAt: "desc" },
    take: max,
    select: {
      name: true,
      email: true,
      whatsapp: true,
      createdAt: true,
      branch: { select: { name: true, city: true } },
    },
  });
}
