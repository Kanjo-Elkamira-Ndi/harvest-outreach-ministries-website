import Link from "next/link";
import { schoolOfMinistry } from "@/content/site";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { Pending } from "@/components/shared/pending";
import { ImageReveal, Reveal } from "@/components/motion/reveal";

export function SchoolOfMinistryFeature() {
  return (
    <section aria-labelledby="som-title" className="overflow-hidden bg-champagne py-24 md:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <ImageReveal from="left" className="relative aspect-[4/3] rounded-frame shadow-lift sm:aspect-[16/10] lg:aspect-[4/5]">
            <div className="relative h-full w-full">
              <MediaImage
                src={schoolOfMinistry.image.url}
                alt={schoolOfMinistry.image.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                style={{ objectPosition: schoolOfMinistry.image.position }}
              />
            </div>
          </ImageReveal>
          <div className="gilt-edge absolute top-6 -right-[5px] bottom-6 w-[5px]" aria-hidden />
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <p className="label-gold">Now in session</p>
          <h2 id="som-title" className="mt-4 font-display text-display-md text-kingdom">
            {schoolOfMinistry.headline}
          </h2>
          <p className="mt-4 font-display text-2xl text-royal italic">{schoolOfMinistry.tagline}</p>
          <Pending as="p" value={schoolOfMinistry.overview} className="mt-6 block text-lg leading-relaxed text-charcoal/85" />
          <dl className="mt-10 grid gap-6 border-t border-kingdom/15 pt-8 sm:grid-cols-3">
            {schoolOfMinistry.details.map((d) => (
              <div key={d.label}>
                <dt className="text-sm font-semibold text-gold-deep">{d.label}</dt>
                <dd className="mt-1 text-charcoal">
                  <Pending value={d.value} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/register?event=school-of-ministry">Register for the School</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent">
              <Link href="/school-of-ministry">Learn more</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
