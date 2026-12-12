/**
 * Database content from "Harvest Tribe Global — Official Website Content
 * Guide" v1.0 (02 December 2026). Applied at the end of seed.ts (fresh
 * databases) and by content-2026-12.ts (existing databases).
 *
 * This is official copy, so it overwrites the matching rows: run it only
 * before administrators start editing this content in the admin (Phase 4).
 * Bracketed values are items the guide marks for verification.
 */
type Db = import("../src/generated/prisma/client").PrismaClient;

const mapSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** §4 — branches. Service times are unchanged from SRS §3.8.1 (guide confirms them). */
const BRANCHES = [
  {
    slug: "harvest-tribe-global",
    data: {
      name: "Harvest Tribe Global Headquarters",
      tagline: "One ministry with a global vision",
      location: "Maryland, USA",
      city: "Maryland",
      address: "Maryland, USA",
      countryCode: "US",
      timezone: "America/New_York",
      description:
        "The headquarters of Harvest Tribe Global is in Maryland, United States of America. From the headquarters, the ministry's global vision and work are supported in collaboration with its leadership and branches.",
      contactPhone: "+1 (443) 243-1364",
      contactEmail: "wesleynjohmunyah@gmail.com",
      mapUrl: null,
      expectedLaunch: null,
      isHeadquarters: true,
      status: "ACTIVE" as const,
      displayOrder: 0,
    },
  },
  {
    slug: "house-of-glory",
    data: {
      name: "House of Glory",
      tagline: "A place of God's presence and glory",
      location: "Acacia",
      address: "[Verified public address to be confirmed]",
      description:
        "House of Glory in Acacia is one of the established branches of Harvest Tribe Global in Yaoundé, Cameroon. It is a place where people gather to worship, receive biblical teaching, grow in faith and build meaningful fellowship.",
      mapUrl: mapSearch("House of Glory Acacia Yaoundé Cameroon"),
      displayOrder: 1,
    },
  },
  {
    slug: "land-of-grace-and-mercy",
    data: {
      name: "Hand of God – Land of Grace and Mercy",
      tagline: "A place of grace, mercy and encounter",
      location: "Damas",
      address: "[Verified public address to be confirmed]",
      establishedYear: 2020,
      description:
        "Established in 2020, Hand of God – Land of Grace and Mercy is located in Damas, Yaoundé, Cameroon. The branch is part of the ministry's continuing commitment to create spaces where people can encounter God, grow in His Word and experience Christian fellowship.",
      imageUrl: "/media/church/hand-of-god-damas.jpg",
      mapUrl: mapSearch("Hand of God Land of Grace and Mercy Damas Yaoundé Cameroon"),
      displayOrder: 2,
    },
  },
  {
    slug: "house-of-transformation",
    data: {
      name: "House of Transformation",
      tagline: "A place of renewal, growth and transformation",
      location: "Mendong",
      address: "Derrière le Camp Mendong, Carrefour du Chef, Yaoundé, Cameroon",
      establishedYear: 2026,
      description:
        "Opened in 2026, House of Transformation is the third established branch of Harvest Tribe Global in Yaoundé, Cameroon. It is committed to seeing lives renewed through God's Word and believers equipped to live out their God-given purpose.",
      mapUrl: mapSearch("Derrière le Camp Mendong, Carrefour du Chef, Yaoundé, Cameroon"),
      displayOrder: 3,
    },
  },
];

/** §5.1 — the featured event. Earlier slug kept as an alias for existing rows. */
export const GATHERING_SLUG = "gathering-of-kingdom-lions";
/** Earlier slugs, kept as aliases so existing rows (and links) are migrated. */
const GATHERING_OLD_SLUGS = [
  "gathering-of-kingdom-lions-2-0",
  "gathering-of-kingdom-lions-and-ministers-conference-2026",
];

const GATHERING = {
  slug: GATHERING_SLUG,
  title: "The Gathering of Kingdom Lions",
  titleFr: "Le Rassemblement des Lions du Royaume",
  theme: "The New Priesthood",
  themeFr: "Le Nouveau Sacerdoce",
  summary:
    "A special gathering for believers, ministers and Kingdom leaders under the theme “The New Priesthood”.",
  description: [
    "The Gathering of Kingdom Lions is a special gathering for believers, ministers and Kingdom leaders. Under the theme 'The New Priesthood', the programme is focused on spiritual growth, prayer, biblical teaching, ministerial strengthening and renewed commitment to Kingdom service.",
    "It is an opportunity to come together, seek God, receive instruction from His Word and be encouraged to fulfil the responsibility of serving His purpose.",
    "Programme highlights may include ministers' sessions, teaching and impartation gatherings, corporate worship and prayer services, subject to the final approved programme.",
  ].join("\n\n"),
  venue: "[Official venue to be confirmed]",
  timeLabel: "Daily services at 5:00 PM; Cross over night service 6:00 PM – 1:00 AM",
  speakers: "[Approved speaker names to be confirmed]",
};

/** Sub-programmes offered at registration (SRS FR-18), linked to the Gathering. */
type Programme = {
  summary: string;
  description: string;
  title?: string;
  timeLabel?: string;
  /** Slug previously used for this programme, when it has been renamed. */
  renameFrom?: string;
};

/**
 * Weekly service schedule supplied by the ministry (December 2026):
 * Cross over night service 6:00 PM – 1:00 AM; all other services begin at 5:00 PM.
 */
const SERVICES = {
  "house-of-glory": [
    { name: "Mid-week Service", type: "MIDWEEK", dayOfWeek: "THURSDAY", startTime: "17:00", endTime: null, displayOrder: 0 },
    { name: "Cross over night service", type: "OTHER", dayOfWeek: "FRIDAY", startTime: "18:00", endTime: "01:00", displayOrder: 1 },
    { name: "Super Sunday Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null, displayOrder: 2 },
    { name: "Testimony Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null, displayOrder: 3 },
  ],
  "land-of-grace-and-mercy": [
    { name: "Mid-week Service", type: "MIDWEEK", dayOfWeek: "WEDNESDAY", startTime: "17:00", endTime: null, displayOrder: 0 },
    { name: "Cross over night service", type: "OTHER", dayOfWeek: "FRIDAY", startTime: "18:00", endTime: "01:00", displayOrder: 1 },
    { name: "Super Celebration Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null, displayOrder: 2 },
  ],
  "house-of-transformation": [
    { name: "Mid-week Service", type: "MIDWEEK", dayOfWeek: "THURSDAY", startTime: "17:00", endTime: null, displayOrder: 0 },
    { name: "Cross over night service", type: "OTHER", dayOfWeek: "FRIDAY", startTime: "18:00", endTime: "01:00", displayOrder: 1 },
    { name: "Arise and Shine Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null, displayOrder: 2 },
  ],
} as const;

const PROGRAMMES: Record<string, Programme> = {
  "ministers-conference-2026": {
    title: "Ministers Conference",
    timeLabel: "Daily sessions at 5:00 PM",
    summary: "Ministers' sessions within The Gathering of Kingdom Lions, 22–31 December 2026.",
    description:
      "Sessions for ministers and Kingdom leaders as part of The Gathering of Kingdom Lions, focused on ministerial strengthening and renewed commitment to Kingdom service.\n\n[Session speakers to be confirmed.]",
  },
  "gathering-of-kingdom-lions-2026": {
    title: "The Gathering of Kingdom Lions",
    timeLabel: "Daily sessions at 5:00 PM",
    summary: "The main gathering sessions of The Gathering of Kingdom Lions, 22–31 December 2026.",
    description:
      "The main sessions of The Gathering of Kingdom Lions under the theme 'The New Priesthood': teaching, impartation, worship and prayer.\n\n[Session speakers to be confirmed.]",
  },
  "cross-over-night-service-december-2026": {
    renameFrom: "all-night-services-december-2026",
    title: "Cross over night service",
    timeLabel: "6:00 PM – 1:00 AM",
    summary: "Cross over night service during The Gathering of Kingdom Lions, 22–31 December 2026.",
    description:
      "Cross over night service held as part of The Gathering of Kingdom Lions: corporate worship, prayer and waiting on God from 6:00 PM to 1:00 AM.\n\n[Venue to be confirmed.]",
  },
};

/** Homepage carousel (FR-45: at least five slides), rewritten in the guide's voice. */
const SLIDES = [
  {
    displayOrder: 1,
    eyebrow: "22–31 December 2026",
    headline: "The Gathering of Kingdom Lions",
    subtext: "The New Priesthood: a special gathering for believers, ministers and Kingdom leaders.",
    ctaLabel: "Register now",
    ctaLink: "/register",
    image: "/media/services/candlelight-worship.jpg",
    imageAlt: "A packed congregation worshipping with raised candles",
    imagePosition: "50% 45%",
    linkToGathering: true,
  },
  {
    displayOrder: 2,
    eyebrow: "Welcome to Harvest Tribe Global",
    headline: "Raising People. Transforming Lives. Advancing God's Kingdom.",
    subtext: "A Christ-centred ministry equipping people to fulfil their God-given purpose.",
    ctaLabel: "Discover our ministry",
    ctaLink: "/about",
    image: "/media/founders/apostle-preaching.jpg",
    imageAlt: "Apostle Westley Munyah preaching in ministerial robes",
    imagePosition: "62% 35%",
  },
  {
    displayOrder: 3,
    eyebrow: "Our branches",
    headline: "One ministry. One vision. A growing family.",
    subtext: "Headquartered in the United States of America, with branches in Acacia, Damas and Mendong, Yaoundé.",
    ctaLabel: "Find a branch",
    ctaLink: "/branches",
    image: "/media/church/hand-of-god-damas.jpg",
    imageAlt: "The Hand of God – Land of Grace and Mercy branch building in Damas",
    imagePosition: "55% 55%",
  },
  {
    displayOrder: 4,
    eyebrow: "Gather with us",
    headline: "Gather. Encounter. Grow.",
    subtext: "Worship services, conferences, prayer gatherings and special programmes throughout the year.",
    ctaLabel: "Join an event",
    ctaLink: "/events",
    image: "/media/services/candlelight-service-1.jpg",
    imageAlt: "Worshippers holding candles in the sanctuary",
    imagePosition: "50% 50%",
  },
  {
    displayOrder: 5,
    eyebrow: "Testimonies",
    headline: "Your story can inspire someone",
    subtext: "Every testimony is an opportunity to remember God's faithfulness.",
    ctaLabel: "Read the testimonies",
    ctaLink: "/testimonies",
    image: "/media/services/candlelight-service-2.jpg",
    imageAlt: "A congregation gathered for an evening service",
    imagePosition: "50% 55%",
  },
];

export async function applyContentGuide(db: Db, log: (msg: string) => void = () => {}) {
  // Branches (the former "coming soon" USA branch becomes the headquarters).
  for (const b of BRANCHES) {
    const r = await db.branch.updateMany({ where: { slug: b.slug }, data: b.data });
    log(`branch ${b.slug}: ${r.count ? "updated" : "missing"}`);
  }

  // Weekly service schedule: Cross over night service overnight, everything
  // else at 5:00 PM.
  for (const [slug, services] of Object.entries(SERVICES)) {
    const branch = await db.branch.findUnique({ where: { slug }, select: { id: true } });
    if (!branch) {
      log(`services ${slug}: branch missing`);
      continue;
    }
    for (const s of services) {
      const existing = await db.service.findFirst({
        where: { branchId: branch.id, name: s.name },
        select: { id: true },
      });
      if (existing) await db.service.update({ where: { id: existing.id }, data: s });
      else await db.service.create({ data: { ...s, branchId: branch.id } });
    }
    await db.service.deleteMany({
      where: { branchId: branch.id, name: { notIn: services.map((s) => s.name) } },
    });
    log(`services ${slug}: ${services.length} synced`);
  }

  // The Gathering of Kingdom Lions (renamed from the SRS conference). Prefer a
  // row that already has the current slug so a rename never hits a duplicate.
  const gathering =
    (await db.event.findUnique({ where: { slug: GATHERING_SLUG }, select: { id: true } })) ??
    (await db.event.findFirst({
      where: { slug: { in: GATHERING_OLD_SLUGS } },
      select: { id: true },
    }));
  if (gathering) {
    await db.event.update({ where: { id: gathering.id }, data: GATHERING });
    log(`event ${GATHERING_SLUG}: updated`);
  }
  for (const [slug, programme] of Object.entries(PROGRAMMES)) {
    const { renameFrom, ...data } = programme;
    const r = await db.event.updateMany({
      where: { slug: { in: renameFrom ? [slug, renameFrom] : [slug] } },
      data: { ...data, slug },
    });
    log(`event ${slug}: ${r.count ? "updated" : "missing"}`);
  }

  // Guide: no standalone School of Ministry; sessions are announced through
  // Events when dates are confirmed — so the undated "in session" record is
  // unpublished rather than shown.
  const som = await db.event.updateMany({ where: { slug: "school-of-ministry" }, data: { status: "DRAFT" } });
  log(`event school-of-ministry: ${som.count ? "unpublished (awaiting dates)" : "missing"}`);

  // Homepage notice: the Gathering replaces the School of Ministry banner.
  const banner = await db.announcement.findFirst({ where: { showAsBanner: true }, orderBy: { publishDate: "desc" } });
  const bannerData = {
    title: "The Gathering of Kingdom Lions",
    content: "Join us for The Gathering of Kingdom Lions, “The New Priesthood”, from 22 to 31 December 2026.",
    linkLabel: "Event details",
    linkUrl: `/events/${GATHERING_SLUG}`,
    showAsBanner: true,
    status: "ACTIVE" as const,
  };
  if (banner) await db.announcement.update({ where: { id: banner.id }, data: bannerData });
  else await db.announcement.create({ data: bannerData });
  log("announcement banner: updated");

  for (const s of SLIDES) {
    const { image, linkToGathering, ...rest } = s;
    const r = await db.carouselSlide.updateMany({
      where: { displayOrder: s.displayOrder },
      data: {
        ...rest,
        imageDesktopUrl: image,
        imageMobileUrl: image,
        eventId: linkToGathering ? (gathering?.id ?? null) : null,
        status: "ACTIVE",
      },
    });
    log(`slide ${s.displayOrder}: ${r.count ? "updated" : "missing"}`);
  }
}
