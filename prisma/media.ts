/**
 * Official photography supplied by the media team (November 2026), mapped to
 * the content it illustrates. Shared by seed.ts (fresh databases) and
 * media-2026-11.ts (existing databases). Alt text describes what is visible
 * and avoids naming anyone who isn't identifiable from the brief.
 *
 * Source files are 1,000–1,280px wide; higher-resolution originals are
 * requested in docs/CONTENT_REQUIREMENTS.md for large hero screens.
 */

type Media = { url: string; alt: string; position?: string };

export const EVENT_MEDIA: Record<string, Media> = {
  "gathering-of-kingdom-lions-and-ministers-conference-2026": {
    url: "/media/services/candlelight-worship.jpg",
    alt: "A packed congregation worshipping with raised candles",
  },
  "ministers-conference-2026": {
    url: "/media/founders/apostle-ministering.jpg",
    alt: "Apostle Westley Munyah ministering in gold and red robes as ministers worship behind him",
  },
  "gathering-of-kingdom-lions-2026": {
    url: "/media/services/candlelight-service-2.jpg",
    alt: "A congregation holding candles during an evening service",
  },
  "all-night-services-december-2026": {
    url: "/media/services/candlelight-service-1.jpg",
    alt: "Candlelight filling the sanctuary during a night prayer service",
  },
  "school-of-ministry": {
    url: "/media/services/teaching-service.jpg",
    alt: "A minister teaching from the pulpit beside the flag of Cameroon",
  },
};

/** Keyed by the seeded slide displayOrder (SRS §3.7.1). Slide 5 keeps its artwork. */
export const SLIDE_MEDIA: Record<number, Required<Media>> = {
  1: {
    url: "/media/services/candlelight-worship.jpg",
    alt: "A packed congregation worshipping with raised candles",
    position: "50% 45%",
  },
  2: {
    url: "/media/founders/apostle-preaching.jpg",
    alt: "Apostle Westley Munyah preaching in ministerial robes",
    position: "62% 35%",
  },
  3: {
    url: "/media/services/candlelight-service-2.jpg",
    alt: "A congregation gathered for an evening service",
    position: "50% 55%",
  },
  4: {
    url: "/media/services/candlelight-service-1.jpg",
    alt: "Worshippers holding candles in the sanctuary",
    position: "50% 50%",
  },
};

type Db = import("../src/generated/prisma/client").PrismaClient;

/**
 * Points seeded rows at the official photography. Only rows still using a
 * generated placeholder are touched, so administrator changes are preserved.
 */
export async function applyMedia(db: Db, log: (msg: string) => void = () => {}) {
  for (const [slug, m] of Object.entries(EVENT_MEDIA)) {
    const r = await db.event.updateMany({
      where: { slug, OR: [{ imageUrl: null }, { imageUrl: { startsWith: "/placeholders/" } }] },
      data: { imageUrl: m.url, imageAlt: m.alt },
    });
    log(`event ${slug}: ${r.count ? "updated" : "unchanged"}`);
  }
  for (const [order, m] of Object.entries(SLIDE_MEDIA)) {
    const r = await db.carouselSlide.updateMany({
      where: { displayOrder: Number(order), imageDesktopUrl: { startsWith: "/placeholders/" } },
      data: { imageDesktopUrl: m.url, imageMobileUrl: m.url, imageAlt: m.alt, imagePosition: m.position },
    });
    log(`slide ${order}: ${r.count ? "updated" : "unchanged"}`);
  }
}
