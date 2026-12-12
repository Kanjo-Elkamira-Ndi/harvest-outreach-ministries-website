/**
 * Development seed.
 *
 *   npm run db:seed
 *
 * Two kinds of records are created:
 *   • SRS data — branches, service times, the December conference, the School
 *     of Ministry banner and the five default carousel slides, taken verbatim
 *     from SRS v1.1 (§3.1, §3.2, §3.7.1, §3.8.1).
 *   • DEMO data — anything the SRS does not specify (descriptions, venues,
 *     exact nightly times). These are marked "[Demo]" or "[ … to be confirmed]"
 *     so they are obvious in the UI and easy to replace from the admin.
 *
 * The seed is idempotent: it upserts by slug / natural key.
 */
import "dotenv/config";
import { hash } from "@node-rs/argon2";
import { PrismaClient } from "../src/generated/prisma/client";
import { createDriverAdapter } from "../src/server/db/adapter";
import { applyMedia } from "./media";
import { applyContentGuide } from "./content";

const db = new PrismaClient({
  adapter: createDriverAdapter(process.env.DATABASE_URL!),
});

const d = (iso: string) => new Date(`${iso}T00:00:00.000Z`);

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password) {
    console.warn("• Skipping admin user: SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set.");
    return;
  }
  if (password.length < 12) throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters.");
  const passwordHash = await hash(password);
  await db.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      fullName: process.env.SEED_ADMIN_NAME ?? "Site Administrator",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log(`• Super-admin ready: ${email}`);
}

async function seedBranches() {
  const branches = [
    {
      slug: "house-of-glory",
      name: "House of Glory",
      location: "Acacia",
      city: "Yaoundé",
      countryCode: "CM",
      displayOrder: 1,
      services: [
        { name: "Mid-week Service", type: "MIDWEEK", dayOfWeek: "THURSDAY", startTime: "17:00", endTime: null },
        { name: "Cross over night service", type: "OTHER", dayOfWeek: "FRIDAY", startTime: "18:00", endTime: "01:00" },
        { name: "Super Sunday Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null },
        { name: "Testimony Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null },
      ],
    },
    {
      slug: "land-of-grace-and-mercy",
      name: "Land of Grace and Mercy",
      location: "Essono City, Damas",
      city: "Yaoundé",
      countryCode: "CM",
      displayOrder: 2,
      services: [
        { name: "Mid-week Service", type: "MIDWEEK", dayOfWeek: "WEDNESDAY", startTime: "17:00", endTime: null },
        { name: "Cross over night service", type: "OTHER", dayOfWeek: "FRIDAY", startTime: "18:00", endTime: "01:00" },
        { name: "Super Celebration Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null },
      ],
    },
    {
      slug: "house-of-transformation",
      name: "House of Transformation",
      location: "[Location to be confirmed]",
      city: "Yaoundé",
      countryCode: "CM",
      displayOrder: 3,
      services: [
        { name: "Mid-week Service", type: "MIDWEEK", dayOfWeek: "THURSDAY", startTime: "17:00", endTime: null },
        { name: "Cross over night service", type: "OTHER", dayOfWeek: "FRIDAY", startTime: "18:00", endTime: "01:00" },
        { name: "Arise and Shine Service", type: "SUNDAY", dayOfWeek: "SUNDAY", startTime: "17:00", endTime: null },
      ],
    },
  ] as const;

  for (const b of branches) {
    const branch = await db.branch.upsert({
      where: { slug: b.slug },
      update: {},
      create: {
        slug: b.slug,
        name: b.name,
        location: b.location,
        city: b.city,
        countryCode: b.countryCode,
        timezone: "Africa/Douala",
        // A search link is a working fallback until exact map pins are supplied.
        mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name} ${b.location} Yaoundé Cameroon`)}`,
        contactPhone: "[Branch phone to be confirmed]",
        status: "ACTIVE",
        displayOrder: b.displayOrder,
      },
    });
    const existing = await db.service.count({ where: { branchId: branch.id } });
    if (existing === 0) {
      await db.service.createMany({
        data: b.services.map((s, i) => ({ ...s, branchId: branch.id, displayOrder: i })),
      });
    }
  }

  await db.branch.upsert({
    where: { slug: "harvest-tribe-global" },
    update: {},
    create: {
      slug: "harvest-tribe-global",
      name: "Harvest Tribe Global",
      location: "[Location to be announced]",
      city: "[City to be announced]",
      countryCode: "US",
      timezone: "America/New_York",
      description: "The church's upcoming branch in the USA.",
      expectedLaunch: "[Launch period to be announced]",
      status: "COMING_SOON",
      displayOrder: 1,
    },
  });
  console.log("• Branches and service times (SRS §3.8.1)");
}

async function seedEvents() {
  const conference = await db.event.upsert({
    where: { slug: "gathering-of-kingdom-lions" },
    update: {},
    create: {
      slug: "gathering-of-kingdom-lions",
      title: "The Gathering of Kingdom Lions",
      summary: "December 22–31, 2026, accompanied by the nightly Cross over night service.",
      description:
        "[Demo] Full conference description, speakers and daily programme to be provided by the church.\n\nThe conference runs from December 22 to 31, 2026, and is accompanied by the nightly Cross over night service.",
      kind: "CONFERENCE",
      startDate: d("2026-12-22"),
      endDate: d("2026-12-31"),
      timeLabel: "[Daily times to be confirmed]",
      venue: "[Venue to be confirmed]",
      imageUrl: "/placeholders/event-conference.svg",
      imageAlt: "Placeholder artwork for The Gathering of Kingdom Lions",
      status: "PUBLISHED",
      isFeatured: true,
      registrationOpen: true,
    },
  });

  // Sub-programmes offered in the registration dropdown (FR-18).
  const programs = [
    {
      slug: "ministers-conference-2026",
      title: "Ministers Conference",
      summary: "Part of the December conference, December 22–31, 2026.",
      kind: "CONFERENCE" as const,
      timeLabel: "[Times to be confirmed]",
      imageUrl: "/placeholders/event-conference.svg",
    },
    {
      slug: "gathering-of-kingdom-lions-2026",
      title: "The Gathering of Kingdom Lions",
      summary: "Part of the December conference, December 22–31, 2026.",
      kind: "CONFERENCE" as const,
      timeLabel: "[Times to be confirmed]",
      imageUrl: "/placeholders/event-conference.svg",
    },
    {
      slug: "cross-over-night-service-december-2026",
      title: "Cross over night service",
      summary: "Nightly Cross over night service throughout the conference, from 6:00 PM to 1:00 AM.",
      kind: "PRAYER" as const,
      timeLabel: "6:00 PM – 1:00 AM",
      imageUrl: "/placeholders/event-prayer.svg",
    },
  ];
  for (const [i, p] of programs.entries()) {
    await db.event.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        ...p,
        description: `[Demo] ${p.title} details to be provided by the church.`,
        startDate: d("2026-12-22"),
        endDate: d("2026-12-31"),
        imageAlt: `Placeholder artwork for ${p.title}`,
        status: "PUBLISHED",
        registrationOpen: true,
        displayOrder: i,
        parentId: conference.id,
      },
    });
  }

  await db.event.upsert({
    where: { slug: "school-of-ministry" },
    update: {},
    create: {
      slug: "school-of-ministry",
      title: "School of Ministry",
      summary: "School of Ministry is currently in session. Join us as we grow in the Word.",
      description: "[Demo] Programme overview, schedule and requirements to be provided by the church.",
      kind: "TRAINING",
      // The SRS states the school is in session but gives no dates.
      startDate: d("2026-11-01"),
      endDate: null,
      timeLabel: "[Class schedule to be confirmed]",
      venue: "[Venue to be confirmed]",
      imageUrl: "/placeholders/event-school.svg",
      imageAlt: "Placeholder artwork for the School of Ministry",
      status: "PUBLISHED",
      registrationOpen: true,
      displayOrder: 10,
    },
  });
  console.log("• Events: December conference + programmes, School of Ministry");
  return conference.id;
}

async function seedAnnouncements() {
  const exists = await db.announcement.findFirst({ where: { showAsBanner: true } });
  if (!exists) {
    await db.announcement.create({
      data: {
        title: "School of Ministry is in session",
        // Verbatim from SRS FR-04.
        content: "🔥 School of Ministry is currently in session! Join us as we grow in the Word.",
        linkLabel: "Learn more",
        linkUrl: "/school-of-ministry",
        showAsBanner: true,
        status: "ACTIVE",
      },
    });
  }
  console.log("• Announcement banner (SRS FR-04)");
}

async function seedSlides(conferenceId: string) {
  if ((await db.carouselSlide.count()) > 0) {
    console.log("• Carousel slides already present — skipped");
    return;
  }
  // SRS §3.7.1 default slides, in order.
  await db.carouselSlide.createMany({
    data: [
      {
        eyebrow: "December 22–31, 2026",
        headline: "The Gathering of Kingdom Lions & Ministers Conference",
        subtext: "December 22–31, 2026, with the nightly Cross over night service.",
        imageDesktopUrl: "/placeholders/slide-conference-desktop.svg",
        imageMobileUrl: "/placeholders/slide-conference-mobile.svg",
        imageAlt: "Placeholder artwork: rays of light for the December conference",
        ctaLabel: "Register now",
        ctaLink: "/register",
        displayOrder: 1,
        eventId: conferenceId,
      },
      {
        eyebrow: "Now in session",
        headline: "School of Ministry is currently in session",
        subtext: "Join us as we grow in the Word.",
        imageDesktopUrl: "/placeholders/slide-school-desktop.svg",
        imageMobileUrl: "/placeholders/slide-school-mobile.svg",
        imageAlt: "Placeholder artwork: an open book",
        ctaLabel: "Learn more & register",
        ctaLink: "/school-of-ministry",
        displayOrder: 2,
      },
      {
        eyebrow: "Three branches in Yaoundé",
        headline: "Our branches and service times",
        subtext: "House of Glory, Land of Grace and Mercy, and House of Transformation.",
        imageDesktopUrl: "/placeholders/slide-branches-desktop.svg",
        imageMobileUrl: "/placeholders/slide-branches-mobile.svg",
        imageAlt: "Placeholder artwork: three arched windows",
        ctaLabel: "Find a branch",
        ctaLink: "/branches",
        displayOrder: 3,
      },
      {
        eyebrow: "Yaoundé, Cameroon",
        headline: "Welcome to Harvest Outreach Ministries Yaoundé",
        subtext: "Get to know the ministry and its Founders.",
        imageDesktopUrl: "/placeholders/slide-welcome-desktop.svg",
        imageMobileUrl: "/placeholders/slide-welcome-mobile.svg",
        imageAlt: "Placeholder artwork: light through an arched window",
        ctaLabel: "About us",
        ctaLink: "/about",
        displayOrder: 4,
      },
      {
        eyebrow: "Coming soon to the USA",
        headline: "Harvest Tribe Global is coming soon",
        subtext: "The church's upcoming branch in the USA.",
        imageDesktopUrl: "/placeholders/slide-global-desktop.svg",
        imageMobileUrl: "/placeholders/slide-global-mobile.svg",
        imageAlt: "Placeholder artwork: a line-drawn globe",
        ctaLabel: "Learn more",
        ctaLink: "/harvest-tribe-global",
        displayOrder: 5,
      },
    ],
  });
  console.log("• Carousel slides (SRS §3.7.1)");
}

async function main() {
  await seedAdmin();
  await seedBranches();
  const conferenceId = await seedEvents();
  await seedAnnouncements();
  await seedSlides(conferenceId);
  // Official photography supplied by the media team (prisma/media.ts).
  await applyMedia(db);
  console.log("• Official photography applied");
  // Official copy from the Harvest Tribe Global content guide (prisma/content.ts).
  await applyContentGuide(db);
  console.log("• Content guide (Dec 2026) applied");
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
