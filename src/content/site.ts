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
  people: [
    {
      title: "Apostle",
      name: "[full name to be confirmed]",
      role: "Founder",
      bio: "[Short biography to be provided by the church media team.]",
      imageUrl: null as string | null,
    },
    {
      title: "Rev.",
      name: "Ethel Wesley",
      role: "Co-Founder",
      bio: "[Short biography to be provided by the church media team.]",
      imageUrl: null as string | null,
    },
  ],
} as const;

/** About Us copy — awaiting official text from church leadership (FR-28/29). */
export const about = {
  history: "[The history of Harvest Outreach Ministries — to be provided by church leadership.]",
  mission: "[Mission statement — to be provided by church leadership.]",
  vision: "[Vision statement — to be provided by church leadership.]",
  coreValues: [
    "[Core value — to be confirmed]",
    "[Core value — to be confirmed]",
    "[Core value — to be confirmed]",
  ],
  welcome:
    "[A short welcome message from the Founders, introducing the ministry to first-time visitors — to be provided by the media team.]",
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
