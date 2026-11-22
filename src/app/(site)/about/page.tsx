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
          <div className="lg:col-span-5">
            <h2 id="history" className="font-display text-display-md text-kingdom">Our history</h2>
            <Reveal>
              <Pending as="p" value={about.history} className="prose-ministry mt-6 block" />
            </Reveal>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <ImageReveal from="right" className="relative aspect-[4/3] rounded-frame shadow-lift">
              <div className="relative h-full w-full">
                <MediaImage
                  src={about.headChurch.url}
                  alt={about.headChurch.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
            </ImageReveal>
            <figcaption className="mt-3 text-sm text-stone">{about.headChurch.caption}</figcaption>
          </figure>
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

      <section aria-labelledby="founders" className="on-dark relative isolate overflow-hidden bg-kingdom py-20 text-white md:py-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_75%_35%,rgba(212,175,55,.14),transparent_70%)]"
        />
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="label-gold">Based in {founders.basedIn}</p>
              <h2 id="founders" className="mt-3 font-display text-display-md text-white">
                Our Founders
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
                The ministry was established by its Founders, {founders.people[0].title}{" "}
                <Pending value={founders.people[0].name} /> and {founders.people[1].title} {founders.people[1].name},
                who are based in {founders.basedIn}.
              </p>
            </div>
            <figure className="relative lg:col-span-7">
              <ImageReveal from="right" className="relative rounded-frame shadow-lift">
                <MediaImage
                  src={founders.portrait.url}
                  alt={founders.portrait.alt}
                  width={founders.portrait.width}
                  height={founders.portrait.height}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-auto w-full"
                />
              </ImageReveal>
              <div className="gilt-edge absolute top-10 -right-[5px] bottom-10 w-[5px]" aria-hidden />
            </figure>
          </div>

          <div className="mt-16 grid gap-10 border-t border-white/15 pt-12 md:grid-cols-2 md:gap-16">
            {founders.people.map((p) => (
              <article key={p.title + p.name}>
                <h3 className="font-display text-3xl font-semibold text-white">
                  {p.title} <Pending value={p.name} />
                </h3>
                <p className="mt-1 text-sm font-semibold text-gold">{p.role}</p>
                <Pending as="p" value={p.bio} className="mt-4 block leading-relaxed text-white/75" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
