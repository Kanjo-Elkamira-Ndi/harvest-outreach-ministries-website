import { brand, site, socialLinks } from "@/content/site";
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

/** schema.org Church + branches as sub-organizations. */
export async function organizationJsonLd() {
  const branches = await getActiveBranches();
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: site.name,
    alternateName: site.localName,
    url: site.url,
    logo: `${site.url}${brand.emblem}`,
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CM" },
    sameAs: socialLinks.map((s) => s.href),
    subOrganization: branches.map((b) => ({
      "@type": "Church",
      name: b.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.address ?? undefined,
        addressLocality: b.city,
        addressCountry: b.countryCode,
      },
    })),
  };
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path },
  };
}
