import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import { charityPage, seo } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { YouTubeLink } from "@/components/shared/youtube-link";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.charity, path: "/charity" });

/**
 * Charity — content guide §6. Activity stories are published only from real,
 * consented reports (guide §6.5); until then the page shows an empty state.
 * Donation instructions are deliberately absent until the ministry approves a
 * giving process (guide publishing note).
 */
export default function CharityPage() {
  return (
    <>
      <PageHero
        label={charityPage.label}
        title={charityPage.heading}
        crumbs={[{ label: "Charity" }]}
        intro={charityPage.intro[0]}
        image={{
          src: "/media/founders/charity 1.jpg",
          alt: "Members of the ministry gathered for a charity and community outreach activity",
          position: "50% 45%",
        }}
      />

      <section aria-labelledby="heart" className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-display text-[1.625rem] leading-snug text-kingdom md:text-[1.875rem]">
              {charityPage.intro[1]}
            </p>
            <figure className="mt-10">
              <ImageReveal from="left" className="relative aspect-[4/3] rounded-frame shadow-soft">
                <div className="relative h-full w-full">
                  <MediaImage
                    src="/media/founders/charity 2.jpg"
                    alt="A community gathering during a Harvest Tribe Global charity activity"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    style={{ objectPosition: "50% 55%" }}
                  />
                </div>
              </ImageReveal>
              <figcaption className="mt-3 text-sm text-stone">
                Serving people and communities with the love of Christ.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
            <h2 id="heart" className="font-display text-display-sm text-kingdom">
              {charityPage.heart.heading}
            </h2>
            {charityPage.heart.body.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-charcoal/85">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="work" className="bg-champagne-50 py-20 md:py-28">
        <div className="container-site">
          <div className="max-w-2xl">
            <h2 id="work" className="font-display text-display-md text-kingdom">
              {charityPage.work.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{charityPage.work.body}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {charityPage.work.gallery.map((photo, index) => (
              <figure key={photo.src}>
                <ImageReveal from={index === 0 ? "left" : "right"} className="relative aspect-[4/3] rounded-frame shadow-soft">
                  <div className="relative h-full w-full">
                    <MediaImage
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      style={{ objectPosition: "50% 50%" }}
                    />
                  </div>
                </ImageReveal>
                <figcaption className="mt-3 text-sm text-stone">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-start gap-5 rounded-lg border border-dashed border-kingdom/20 bg-white px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-royal-100 text-royal">
                <HeartHandshake className="size-6" aria-hidden />
              </span>
              <p className="max-w-xl text-stone">{charityPage.work.empty}</p>
            </div>
            <YouTubeLink label="Watch our outreach videos" variant="outline" className="shrink-0 text-sm text-stone" />
          </div>
        </div>
      </section>

      <section aria-labelledby="enquire" className="on-dark bg-kingdom py-20 text-white md:py-24">
        <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="enquire" className="font-display text-display-md text-white">
              {charityPage.enquire.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">{charityPage.enquire.body}</p>
          </div>
          <Button asChild variant="gold" size="lg">
            <Link href="/contact">{charityPage.enquire.cta}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
