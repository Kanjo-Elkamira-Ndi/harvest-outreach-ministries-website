import "server-only";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export async function getAdminBranches() {
  await requireAdminModule("branches");
  return db.branch.findMany({
    orderBy: [{ isHeadquarters: "desc" }, { countryCode: "asc" }, { displayOrder: "asc" }],
    select: {
      id: true,
      slug: true,
      name: true,
      city: true,
      countryCode: true,
      status: true,
      isHeadquarters: true,
      displayOrder: true,
      _count: { select: { services: true } },
    },
  });
}

export async function getAdminBranch(id: string) {
  await requireAdminModule("branches");
  return db.branch.findUnique({
    where: { id },
    include: { services: { orderBy: [{ displayOrder: "asc" }, { startTime: "asc" }] } },
  });
}

export async function getAdminService(branchId: string, serviceId: string) {
  await requireAdminModule("branches");
  return db.service.findFirst({ where: { id: serviceId, branchId } });
}
