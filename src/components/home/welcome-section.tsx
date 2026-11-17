import Link from "next/link";
import { about, founders, site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { Pending } from "@/components/shared/pending";
import { ImageReveal, Reveal } from "@/components/motion/reveal";

export function WelcomeSection() {
  const [apostle, reverend] = founders.people;
  return (
    <section aria-labelledby="welcome-title" className="overflow-hidden bg-white py-24 md:py-32">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 id="welcome-title" className="font-display text-display-md text-kingdom">
            Welcome to {site.localName}
          </h2>
          <Pending as="p" value={about.welcome} className="mt-6 block text-lg leading-relaxed text-charcoal/85" />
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

        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:pl-10">
            {[apostle, reverend].map((p, i) => (
              <figure key={p.title + p.name} className={i === 1 ? "mt-16 sm:mt-24" : undefined}>
                <ImageReveal from={i === 0 ? "bottom" : "left"} className="relative aspect-[4/5] rounded-frame">
                  <div className="relative h-full w-full">
                    <MediaImage
                      src={p.imageUrl ?? "/placeholders/portrait-founder.svg"}
                      alt={p.imageUrl ? `${p.title} ${p.name}` : `Portrait placeholder for ${p.title} ${p.name}`}
                      fill
                      sizes="(min-width: 1024px) 28vw, 45vw"
                    />
                  </div>
                </ImageReveal>
                {i === 0 ? (
                  <div className="gilt-edge -mt-px h-[4px] w-full" aria-hidden />
                ) : null}
                <figcaption className="mt-4">
                  <div className="font-display text-xl leading-tight font-semibold text-kingdom sm:text-2xl">
                    {p.title} <Pending value={p.name} />
                  </div>
                  <div className="mt-1 text-sm text-stone">{p.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
