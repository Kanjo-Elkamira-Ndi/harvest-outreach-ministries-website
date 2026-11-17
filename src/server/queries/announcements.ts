import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/server/db/client";
import { CacheTags } from "@/server/cache-tags";

/** Current homepage banner announcement (FR-04/05), if any. */
export async function getBannerAnnouncement() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CacheTags.announcements);
  const now = new Date();
  return db.announcement.findFirst({
    where: {
      status: "ACTIVE",
      showAsBanner: true,
      publishDate: { lte: now },
      OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
    },
    orderBy: { publishDate: "desc" },
    select: { id: true, title: true, content: true, linkLabel: true, linkUrl: true },
  });
}
