import "server-only";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export async function getAdminUsers() {
  await requireAdminModule("users");
  return db.user.findMany({
    orderBy: [{ role: "desc" }, { fullName: "asc" }],
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      isActive: true,
      mustChangePassword: true,
      lastLoginAt: true,
      createdAt: true,
    },
  });
}

export async function getAdminUser(id: string) {
  await requireAdminModule("users");
  return db.user.findUnique({
    where: { id },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      isActive: true,
      mustChangePassword: true,
      lastLoginAt: true,
      createdAt: true,
      _count: { select: { sessions: true } },
    },
  });
}

export async function countActiveSuperAdmins() {
  await requireAdminModule("users");
  return db.user.count({ where: { role: "SUPER_ADMIN", isActive: true } });
}
