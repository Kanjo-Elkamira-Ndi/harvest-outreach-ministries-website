import Link from "next/link";
import { schoolOfMinistry } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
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
          <dl className="space-y-6 border-t border-hairline pt-6 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {schoolOfMinistry.details.map((d) => (
              <div key={d.label}>
                <dt className="text-sm font-semibold text-gold-deep">{d.label}</dt>
                <dd className="mt-1 text-lg text-charcoal"><Pending value={d.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
