import Link from "next/link";
import { schoolOfMinistry } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { MediaImage } from "@/components/shared/media-image";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "School of Ministry",
  description: "School of Ministry is currently in session. Join us as we grow in the Word.",
  path: "/school-of-ministry",
});

export default function SchoolOfMinistryPage() {
  return (
    <>
      <PageHero label="Now in session" title="School of Ministry" intro={`${schoolOfMinistry.headline}. ${schoolOfMinistry.tagline}.`}>
        <div className="mt-10">
          <Button asChild variant="gold" size="lg"><Link href="/register?event=school-of-ministry">Register for the School</Link></Button>
        </div>
      </PageHero>
      <section aria-labelledby="overview" className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="overview" className="font-display text-display-md text-kingdom">About the programme</h2>
            <Pending as="p" value={schoolOfMinistry.overview} className="prose-ministry mt-6 block" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[4/3] overflow-hidden rounded-frame shadow-lift">
              <MediaImage
                src={schoolOfMinistry.image.url}
                alt={schoolOfMinistry.image.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                style={{ objectPosition: schoolOfMinistry.image.position }}
              />
            </div>
            <dl className="mt-8 space-y-5 border-t border-hairline pt-6">
              {schoolOfMinistry.details.map((d) => (
                <div key={d.label}>
                  <dt className="text-sm font-semibold text-gold-deep">{d.label}</dt>
                  <dd className="mt-1 text-lg text-charcoal"><Pending value={d.value} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
