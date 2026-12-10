import Link from "next/link";
import { ministriesPage, seo } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { MediaImage } from "@/components/shared/media-image";
import { Button } from "@/components/ui/button";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.ministries, path: "/ministries" });

/** Ministries — content guide §3. */
export default function MinistriesPage() {
  const som = ministriesPage.schoolOfMinistry;
  return (
    <>
      <PageHero
        title={ministriesPage.heading}
        crumbs={[{ label: "Ministries" }]}
        intro={ministriesPage.intro}
        image={{
          src: ministriesPage.schoolOfMinistry.image.url,
          alt: ministriesPage.schoolOfMinistry.image.alt,
          position: ministriesPage.schoolOfMinistry.image.position,
        }}
      />

      <section aria-labelledby="areas" className="bg-white py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="areas" className="font-display text-display-md text-kingdom">
              Our ministry areas
            </h2>
            <Pending value={ministriesPage.pending} className="max-w-md text-sm text-stone" />
          </div>
          <Stagger as="ul" className="mt-12 grid border-t border-hairline md:grid-cols-2 lg:grid-cols-3">
            {ministriesPage.areas.map((m) => (
              <StaggerItem
                as="li"
                key={m.name}
                className="border-b border-hairline py-8 md:pr-10 lg:[&:not(:nth-child(3n))]:border-r lg:[&:not(:nth-child(3n+1))]:pl-10"
              >
                <h3 className="font-display text-2xl font-semibold text-kingdom">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/80">{m.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="school-of-ministry" aria-labelledby="som" className="scroll-mt-24 overflow-hidden bg-champagne py-20 md:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <ImageReveal from="left" className="relative aspect-[4/3] rounded-frame shadow-lift">
              <div className="relative h-full w-full">
                <MediaImage
                  src={som.image.url}
                  alt={som.image.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  style={{ objectPosition: som.image.position }}
                />
              </div>
            </ImageReveal>
            <div className="gilt-edge absolute top-6 -right-[5px] bottom-6 w-[5px]" aria-hidden />
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <h2 id="som" className="font-display text-display-md text-kingdom">
              {som.heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/85">{som.body}</p>
            <div className="mt-8">
              <Button asChild>
                <Link href="/events">{som.cta}</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="serve" className="bg-white py-20 md:py-24">
        <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="serve" className="font-display text-display-md text-kingdom">
              {ministriesPage.serve.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone">{ministriesPage.serve.body}</p>
          </div>
          <Button asChild variant="primary" size="lg">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
