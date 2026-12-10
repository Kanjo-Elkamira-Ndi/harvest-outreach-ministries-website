import type { Metadata } from "next";
import { site, socialLinks, youtube, brand } from "@/content/site";
import { getActiveBranches } from "@/server/queries/branches";

/** Renders a JSON-LD script. Content is JSON-serialized and `<` escaped. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** schema.org Church with the Yaoundé branches as sub-organizations. */
export async function organizationJsonLd() {
  const branches = await getActiveBranches();
  const isReal = (v: string | null | undefined) => (v && !v.trim().startsWith("[") ? v : undefined);
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: site.name,
    slogan: site.tagline,
    url: site.url,
    logo: `${site.url}${brand.emblem}`,
    description: site.description,
    address: { "@type": "PostalAddress", addressCountry: "US" },
    sameAs: [...socialLinks.map((s) => s.href), ...(youtube.url ? [youtube.url] : [])],
    subOrganization: branches
      .filter((b) => !b.isHeadquarters)
      .map((b) => ({
        "@type": "Church",
        name: b.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: isReal(b.address),
          addressLocality: b.city,
          addressCountry: b.countryCode,
        },
      })),
  };
}

/** Page metadata using the content guide's full titles (§11). */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}
