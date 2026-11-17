import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPublishedEventSlugs } from "@/server/queries/events";

const STATIC_ROUTES = [
  "",
  "/about",
  "/ministries",
  "/school-of-ministry",
  "/branches",
  "/events",
  "/register",
  "/harvest-tribe-global",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPublishedEventSlugs();
  return [
    ...STATIC_ROUTES.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...slugs.map((slug) => ({ url: `${site.url}/events/${slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
