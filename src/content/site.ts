/**
 * Centralized site content.
 *
 * Everything the church media team still has to supply lives here (or in the
 * database seed for admin-managed content). Values wrapped in square brackets
 * — "[ … ]" — are development placeholders: the <Pending> component renders
 * them with a visible dashed treatment so they can't ship unnoticed.
 *
 * See docs/CONTENT_REQUIREMENTS.md for the full list of outstanding items.
 */

export const site = {
  /** Brand name used in the header, metadata and footer. */
  name: "Harvest Outreach Ministries International",
  shortName: "HOMI",
  /** SRS FR-01 official local name. */
  localName: "Harvest Outreach Ministries Yaoundé",
  city: "Yaoundé",
  country: "Cameroon",
  description:
    "Harvest Outreach Ministries International — a church family in Yaoundé, Cameroon, with three branches, a School of Ministry and Harvest Tribe Global, coming soon to the USA.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  /** Default service-time zone for Cameroon branches (FR-66). */
  timezone: "Africa/Douala",
} as const;

/**
 * Official logo (media team, November 2026), processed by
 * scripts/process-logo.mjs from media-inbox/logo-source.jpg.
 * Note: the emblem includes "TV" — confirm whether this is the church's
 * own mark or the Harvest TV media-arm logo (CONTENT_REQUIREMENTS.md).
 */
export const brand = {
  emblem: "/brand/logo-emblem.png",
  /** 128px palette PNG (~15 KB) for places that bypass next/image. */
  emblemSmall: "/brand/logo-emblem-128.png",
  lockup: "/brand/logo-full.png",
  lockupWidth: 830,
  lockupHeight: 904,
  tagline: "From Glory to Glory",
} as const;

export const contact = {
  email: "[church email to be confirmed]",
  phone: "[main phone number to be confirmed]",
  /** WhatsApp number in international format without "+", e.g. 2376XXXXXXXX. */
  whatsapp: "" as string,
  address: "[head office address in Yaoundé to be confirmed]",
} as const;

/** Only the accounts the church has confirmed. Do not add others. */
export const socialLinks = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@harvestoutreachministriesintl",
    href: "https://www.instagram.com/harvestoutreachministriesintl/",
  },
  {
    platform: "facebook",
    label: "Facebook",
    handle: "Harvest Outreach Ministries",
    href: "https://www.facebook.com/share/19tLzaRjkx/",
  },
] as const;

export type SocialPlatform = (typeof socialLinks)[number]["platform"];

export const founders = {
  basedIn: "Maryland, USA",
  /** Joint portrait supplied by the media team (Nov 2026). */
  photo: {
    url: "/media/founders/founders-together.jpg",
    alt: "The Founders of Harvest Outreach Ministries standing together",
  },
  /** Studio portrait of both Founders on a black backdrop (Nov 2026). */
  portrait: {
    url: "/media/founders/founders-portrait.jpg",
    alt: "Portrait of Apostle Westley Munyah and Rev. Ethel Wesley, the Founders",
    width: 1080,
    height: 730,
  },
  people: [
    {
      title: "Apostle",
      name: "Westley Munyah",
      role: "Founder",
      bio: "[Short biography to be provided by the church media team.]",
      imageUrl: "/media/founders/apostle-preaching.jpg" as string | null,
      imageAlt: "Apostle Westley Munyah preaching in ministerial robes",
      /** Focal point for portrait crops of a landscape photo. */
      imagePosition: "64% 30%",
    },
    {
      title: "Rev.",
      // SRS spelling. Media-team filenames use "Westley" — awaiting confirmation.
      name: "Ethel Wesley",
      role: "Co-Founder",
      bio: "[Short biography to be provided by the church media team.]",
      imageUrl: "/media/founders/rev-ethel.jpg" as string | null,
      imageAlt: "Rev. Ethel Wesley",
      imagePosition: "50% 25%",
    },
  ],
} as const;

/** About Us copy — awaiting official text from church leadership (FR-28/29). */
export const about = {
  /**
   * Media-team file "head-church.jpg". The building's sign reads "THE HAND OF
   * GOD", which matches none of the SRS branch names — caption kept generic
   * until the church confirms what this building is called.
   */
  headChurch: {
    url: "/media/church/head-church.jpg",
    alt: "The church building, a two-storey white hall with blue windows",
    caption: "Our head church in Yaoundé",
  },
  history: "[The history of Harvest Outreach Ministries — to be provided by church leadership.]",
  mission: "[Mission statement — to be provided by church leadership.]",
  vision: "[Vision statement — to be provided by church leadership.]",
  coreValues: [
    "[Core value — to be confirmed]",
    "[Core value — to be confirmed]",
    "[Core value — to be confirmed]",
  ],
  /** Supplied by the media team; shown on the homepage welcome section. */
  welcome: {
    greeting: "Welcome to Harvest Outreach Ministries International!",
    paragraphs: [
      "We are delighted to have you here. We believe your visit is not by chance, but by divine purpose. Our heart is to see lives transformed through the Word of God, encounter His presence, discover purpose, and grow in Him.",
      "Whether you are seeking God, looking for a spiritual home, or longing to grow in your faith, you are welcome here. We pray that through this ministry, you will experience God’s love, be strengthened in faith, and walk in the fullness of His purpose for your life.",
      "We look forward to welcoming you into our family. May you flourish in His presence!",
    ],
    signature: `With love, ${founders.people[0].title} ${founders.people[0].name} & ${founders.people[1].title} ${founders.people[1].name}`,
    signOff: "Founders, Harvest Outreach Ministries",
  },
} as const;

/** Ministries and departments (FR-31). Names and descriptions pending. */
export const ministries = [
  { name: "[Ministry / department name]", description: "[Description to be provided.]" },
  { name: "[Ministry / department name]", description: "[Description to be provided.]" },
  { name: "[Ministry / department name]", description: "[Description to be provided.]" },
  { name: "[Ministry / department name]", description: "[Description to be provided.]" },
] as const;

export const schoolOfMinistry = {
  headline: "School of Ministry is currently in session",
  image: {
    url: "/media/services/teaching-service.jpg",
    alt: "A minister teaching from the pulpit beside the flag of Cameroon",
    position: "38% 50%",
  },
  tagline: "Join us as we grow in the Word",
  overview:
    "[Overview of the School of Ministry: who it is for, how long it runs and what students study — to be provided.]",
  details: [
    { label: "Schedule", value: "[Class days and times to be confirmed]" },
    { label: "Venue", value: "[Venue to be confirmed]" },
    { label: "Duration", value: "[Programme length to be confirmed]" },
  ],
} as const;

export const harvestTribeGlobal = {
  name: "Harvest Tribe Global",
  summary: "The church's upcoming branch in the USA.",
  description:
    "[A short description of Harvest Tribe Global and its vision — to be provided by the church.]",
  expectedLaunch: "[Launch period to be announced]",
} as const;

/**
 * Homepage scripture. Matthew 9:37–38 (KJV, public domain) is a placeholder
 * chosen because it echoes the ministry's name — the church should confirm or
 * replace it.
 */
export const featuredScripture = {
  text: "The harvest truly is plenteous, but the labourers are few; pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
  reference: "Matthew 9:37–38",
  version: "KJV",
  isPlaceholder: true,
} as const;

/** True when a content value is still a development placeholder. */
export function isPending(value: string | null | undefined): boolean {
  return !value || value.trim().startsWith("[");
}
