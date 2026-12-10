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
      location: "United States of America",
      city: "[City to be confirmed]",
      address: "[Approved public address to be confirmed]",
      countryCode: "US",
      timezone: "America/New_York",
      description:
        "The headquarters of Harvest Tribe Global is in the United States of America. From the headquarters, the ministry's global vision and work are supported in collaboration with its leadership and branches.",
      // HQ contact details are shown from site.ts (contact) until approved.
      contactPhone: null,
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
export const GATHERING_SLUG = "gathering-of-kingdom-lions-2-0";
const GATHERING_OLD_SLUG = "gathering-of-kingdom-lions-and-ministers-conference-2026";

const GATHERING = {
  slug: GATHERING_SLUG,
  title: "The Gathering of Kingdom Lions 2.0",
  titleFr: "Le Rassemblement des Lions du Royaume 2.0",
  theme: "The New Priesthood",
  themeFr: "Le Nouveau Sacerdoce",
  summary:
    "A special gathering for believers, ministers and Kingdom leaders under the theme “The New Priesthood”.",
  description: [
    "The Gathering of Kingdom Lions 2.0 is a special gathering for believers, ministers and Kingdom leaders. Under the theme 'The New Priesthood', the programme is focused on spiritual growth, prayer, biblical teaching, ministerial strengthening and renewed commitment to Kingdom service.",
    "It is an opportunity to come together, seek God, receive instruction from His Word and be encouraged to fulfil the responsibility of serving His purpose.",
    "Programme highlights may include ministers' sessions, teaching and impartation gatherings, corporate worship and prayer services, subject to the final approved programme.",
  ].join("\n\n"),
  venue: "[Official venue to be confirmed]",
  timeLabel: "[Daily times to be confirmed]",
  speakers: "[Approved speaker names to be confirmed]",
};

/** Sub-programmes offered at registration (SRS FR-18), linked to the Gathering. */
const PROGRAMMES: Record<string, { summary: string; description: string }> = {
  "ministers-conference-2026": {
    summary: "Ministers' sessions within The Gathering of Kingdom Lions 2.0, 22–31 December 2026.",
    description:
      "Sessions for ministers and Kingdom leaders as part of The Gathering of Kingdom Lions 2.0, focused on ministerial strengthening and renewed commitment to Kingdom service.\n\n[Session times and speakers to be confirmed.]",
  },
  "gathering-of-kingdom-lions-2026": {
    summary: "The main gathering sessions of The Gathering of Kingdom Lions 2.0, 22–31 December 2026.",
    description:
      "The main sessions of The Gathering of Kingdom Lions 2.0 under the theme 'The New Priesthood': teaching, impartation, worship and prayer.\n\n[Session times to be confirmed.]",
  },
  "all-night-services-december-2026": {
    summary: "Corporate worship and prayer services during The Gathering of Kingdom Lions 2.0.",
    description:
      "Corporate worship and prayer services held as part of The Gathering of Kingdom Lions 2.0.\n\n[Service times to be confirmed.]",
  },
};

/** Homepage carousel (FR-45: at least five slides), rewritten in the guide's voice. */
const SLIDES = [
  {
    displayOrder: 1,
    eyebrow: "22–31 December 2026",
    headline: "The Gathering of Kingdom Lions 2.0",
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

  // The Gathering of Kingdom Lions 2.0 (renamed from the SRS conference).
  const gathering = await db.event.findFirst({
    where: { slug: { in: [GATHERING_SLUG, GATHERING_OLD_SLUG] } },
    select: { id: true },
  });
  if (gathering) {
    await db.event.update({ where: { id: gathering.id }, data: GATHERING });
    log(`event ${GATHERING_SLUG}: updated`);
  }
  for (const [slug, data] of Object.entries(PROGRAMMES)) {
    const r = await db.event.updateMany({ where: { slug }, data });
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
    title: "The Gathering of Kingdom Lions 2.0",
    content: "Join us for The Gathering of Kingdom Lions 2.0, “The New Priesthood”, from 22 to 31 December 2026.",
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
