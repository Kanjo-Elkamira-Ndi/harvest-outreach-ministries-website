import { about, founders } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About us",
  description: "The history, mission, vision and Founders of Harvest Outreach Ministries International.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="About us" intro="Our story, what we believe we are called to, and the Founders who lead us." />

      <section aria-labelledby="history" className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="history" className="font-display text-display-md text-kingdom lg:col-span-4">Our history</h2>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <Pending as="p" value={about.history} className="prose-ministry block" />
          </Reveal>
        </div>
      </section>

      <section aria-label="Mission and vision" className="bg-champagne-50 py-20 md:py-28">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-16">
          {[
            ["Our mission", about.mission],
            ["Our vision", about.vision],
          ].map(([title, text]) => (
            <Reveal key={title}>
              <div className="gilt-rule w-16" aria-hidden />
              <h2 className="mt-6 font-display text-display-sm text-kingdom">{title}</h2>
              <Pending as="p" value={text} className="mt-4 block text-lg leading-relaxed text-charcoal/85" />
            </Reveal>
          ))}
        </div>
        <div className="container-site mt-16">
          <h2 className="font-display text-display-sm text-kingdom">Core values</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {about.coreValues.map((v, i) => (
              <li key={i} className="border-t border-kingdom/15 pt-4 text-lg text-charcoal">
                <Pending value={v} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="founders" className="bg-white py-20 md:py-28">
        <div className="container-site">
          <h2 id="founders" className="font-display text-display-md text-kingdom">Our Founders</h2>
          <p className="mt-4 max-w-2xl text-lg text-stone">The Founders of the ministry are based in {founders.basedIn}.</p>
          <div className="mt-14 grid gap-16 md:grid-cols-2 md:gap-12">
            {founders.people.map((p) => (
              <article key={p.title + p.name} className="grid gap-6 sm:grid-cols-[14rem_1fr] md:grid-cols-1 lg:grid-cols-[15rem_1fr]">
                <ImageReveal className="relative aspect-[4/5] rounded-frame">
                  <div className="relative h-full w-full">
                    <MediaImage
                      src={p.imageUrl ?? "/placeholders/portrait-founder.svg"}
                      alt={p.imageUrl ? `${p.title} ${p.name}` : `Portrait placeholder for ${p.title} ${p.name}`}
                      fill
                      sizes="(min-width: 768px) 15rem, 100vw"
                    />
                  </div>
                </ImageReveal>
                <div>
                  <h3 className="font-display text-3xl font-semibold text-kingdom">
                    {p.title} <Pending value={p.name} />
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-gold-deep">{p.role}, based in {founders.basedIn}</p>
                  <Pending as="p" value={p.bio} className="mt-4 block leading-relaxed text-charcoal/85" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
