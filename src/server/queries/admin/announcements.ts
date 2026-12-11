import "server-only";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export async function getAdminAnnouncements() {
  await requireAdminModule("announcements");
  return db.announcement.findMany({
    orderBy: [{ status: "asc" }, { publishDate: "desc" }],
    select: {
      id: true,
      title: true,
      content: true,
      showAsBanner: true,
      status: true,
      publishDate: true,
      expiresAt: true,
      linkLabel: true,
      linkUrl: true,
    },
  });
}

export async function getAdminAnnouncement(id: string) {
  await requireAdminModule("announcements");
  return db.announcement.findUnique({ where: { id } });
}
