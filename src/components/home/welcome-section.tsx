import Link from "next/link";
import { about, founders, site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal, Reveal } from "@/components/motion/reveal";

/**
 * Welcome + Founders (FR-01, FR-61/62). The Founders' joint portrait leads;
 * an inset of the Apostle ministering adds movement without a second
 * competing portrait.
 */
export function WelcomeSection() {
  const [apostle, reverend] = founders.people;
  return (
    <section aria-labelledby="welcome-title" className="overflow-hidden bg-white py-24 md:py-32">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="label-gold">A note from our Founders</p>
          <h2 id="welcome-title" className="mt-3 font-display text-display-md text-kingdom">
            Welcome to {site.localName}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/85">
            <p className="font-medium text-kingdom">{about.welcome.greeting}</p>
            {about.welcome.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-1 font-display text-lg text-kingdom">
              <span className="italic">{about.welcome.signature}</span>
              <span className="mt-1 block text-sm not-italic text-stone">{about.welcome.signOff}</span>
            </p>
          </div>
          <dl className="mt-10 divide-y divide-hairline border-y border-hairline">
            {[
              ["Where we gather", "Three branches across Yaoundé, Cameroon"],
              ["Our Founders", `Based in ${founders.basedIn}`],
              ["Growing family", "Harvest Tribe Global, coming soon to the USA"],
            ].map(([term, detail]) => (
              <div key={term} className="grid grid-cols-[9rem_1fr] gap-4 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="text-sm font-semibold text-gold-deep">{term}</dt>
                <dd className="text-charcoal">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="primary">
              <Link href="/about">About the ministry</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/branches">Plan a visit</Link>
            </Button>
          </div>
        </Reveal>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <figure className="relative ml-auto w-[82%] sm:w-[70%] lg:w-[78%]">
            <ImageReveal from="bottom" className="relative aspect-[3/4] rounded-frame shadow-lift">
              <div className="relative h-full w-full">
                <MediaImage
                  src={founders.photo.url}
                  alt={founders.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 60vw, 82vw"
                  style={{ objectPosition: "50% 20%" }}
                />
              </div>
            </ImageReveal>
            <div className="gilt-edge absolute top-8 -right-[5px] bottom-8 w-[5px]" aria-hidden />
            <figcaption className="mt-5 pl-1">
              <span className="block font-display text-xl leading-snug font-semibold text-kingdom sm:text-2xl">
                {apostle.title} {apostle.name} and {reverend.title} {reverend.name}
              </span>
              <span className="mt-1 block text-sm text-stone">Founders, based in {founders.basedIn}</span>
            </figcaption>
          </figure>

          {/* Inset: the Apostle ministering */}
          <div className="absolute bottom-24 left-0 w-[46%] sm:bottom-28 sm:w-[40%] lg:-left-6 lg:w-[44%]">
            <ImageReveal from="left" className="relative aspect-[4/3] rounded-frame shadow-lift ring-[6px] ring-white">
              <div className="relative h-full w-full">
                <MediaImage
                  src="/media/founders/apostle-ministering.jpg"
                  alt="Apostle Westley Munyah ministering during a service"
                  fill
                  sizes="(min-width: 1024px) 20vw, 46vw"
                  style={{ objectPosition: "42% 35%" }}
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
