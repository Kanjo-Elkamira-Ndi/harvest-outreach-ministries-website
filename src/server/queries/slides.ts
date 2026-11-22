import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/server/db/client";
import { CacheTags } from "@/server/cache-tags";
import { churchToday } from "@/lib/dates";

export type HeroSlide = {
  id: string;
  eyebrow: string | null;
  headline: string;
  subtext: string;
  imageDesktopUrl: string;
  imageMobileUrl: string;
  imageAlt: string;
  imagePosition: string | null;
  ctaLabel: string;
  ctaLink: string;
};

/**
 * Active carousel slides in display order (FR-45, FR-51, FR-52).
 * A slide is hidden when inactive, outside its display window, or when its
 * linked event has ended or been unpublished.
 */
export async function getActiveSlides(): Promise<HeroSlide[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CacheTags.slides, CacheTags.events);
  const now = new Date();
  const today = churchToday(now);
  return db.carouselSlide.findMany({
    where: {
      status: "ACTIVE",
      AND: [
        { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
        { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
        {
          OR: [
            { eventId: null },
            {
              event: {
                status: "PUBLISHED",
                OR: [{ endDate: null }, { endDate: { gte: today } }],
              },
            },
          ],
        },
      ],
    },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    select: {
      id: true,
      eyebrow: true,
      headline: true,
      subtext: true,
      imageDesktopUrl: true,
      imageMobileUrl: true,
      imageAlt: true,
      imagePosition: true,
      ctaLabel: true,
      ctaLink: true,
    },
  });
}
