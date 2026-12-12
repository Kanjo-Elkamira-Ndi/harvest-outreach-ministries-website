import Link from "next/link";
import { about, leadership, leaderName, seo, type Leader } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { MediaImage } from "@/components/shared/media-image";
import { Button } from "@/components/ui/button";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.about, path: "/about" });

/** About Us — content guide §2. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        title={about.heading}
        crumbs={[{ label: "About us" }]}
        intro={about.intro[0]}
        image={{ src: leadership.together.url, alt: leadership.together.alt, position: "50% 22%" }}
      />

      {/* §2.1 introduction + global identity */}
      <section aria-label="Introduction" className="bg-white py-20 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-display text-[1.625rem] leading-snug text-kingdom md:text-[1.875rem]">
              {about.intro[1]}
            </p>
            <h2 className="mt-10 font-sans text-sm font-semibold text-gold-deep">{about.globalIdentity.heading}</h2>
            <p className="mt-2 max-w-xl leading-relaxed text-charcoal/85">{about.globalIdentity.body}</p>
          </Reveal>
          <figure className="lg:col-span-5 lg:col-start-8">
            <ImageReveal from="right" className="relative aspect-[4/3] rounded-frame shadow-lift">
              <div className="relative h-full w-full">
                <MediaImage src={about.branchPhoto.url} alt={about.branchPhoto.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            </ImageReveal>
            <figcaption className="mt-3 text-sm text-stone">{about.branchPhoto.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* §2.2 history — a dated sequence */}
      <section aria-labelledby="history" className="bg-champagne-50 py-20 md:py-28">
        <div className="container-site">
          <p className="label-gold">Our history</p>
          <h2 id="history" className="mt-3 max-w-3xl font-display text-display-md text-kingdom">
            {about.historyHeading}
          </h2>
          <ol className="relative mt-14 space-y-12 border-l border-gold/50 pl-8 md:ml-[11rem] md:pl-12">
            {about.history.map((h) => (
              <Reveal as="li" key={h.title} className="relative" y={14}>
                <span className="absolute top-2 -left-[calc(2rem+5px)] size-[9px] rotate-45 bg-gold md:-left-[calc(3rem+5px)]" aria-hidden />
                <p className="font-display text-xl leading-none font-semibold text-royal md:absolute md:top-1 md:-left-[14rem] md:w-[9.5rem] md:text-right">
                  {h.marker}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-kingdom md:mt-0">{h.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-charcoal/85">{h.body}</p>
                {"pending" in h && h.pending ? (
                  <Pending as="p" value={h.pending} className="mt-2 block text-sm text-stone" />
                ) : null}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* §2.3 founders and leadership */}
      <section aria-labelledby="leadership" className="on-dark relative isolate overflow-hidden bg-kingdom py-20 text-white md:py-28">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_80%_30%,rgba(212,175,55,.14),transparent_70%)]" />
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="label-gold">Founders and leadership</p>
              <h2 id="leadership" className="mt-3 font-display text-display-md text-white">
                Led with faith and a shared assignment
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
                {leaderName(leadership.founder)} founded the ministry, with {leaderName(leadership.ethel)} supporting its
                vision and work, and {leaderName(leadership.leadPastor)} serving as Lead Pastor.
              </p>
            </div>
            <figure className="relative lg:col-span-7">
              <ImageReveal from="right" className="relative rounded-frame shadow-lift">
                <MediaImage
                  src={leadership.portrait.url}
                  alt={leadership.portrait.alt}
                  width={leadership.portrait.width}
                  height={leadership.portrait.height}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-auto w-full"
                />
              </ImageReveal>
              <div className="gilt-edge absolute top-10 -right-[5px] bottom-10 w-[5px]" aria-hidden />
            </figure>
          </div>

          <div className="mt-16 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-3 md:gap-10">
            {[leadership.founder, leadership.ethel, leadership.leadPastor].map((l) => (
              <LeaderCard key={l.name} leader={l} />
            ))}
          </div>

          <div className="mt-16 max-w-3xl border-t border-white/15 pt-10">
            <h3 className="font-display text-2xl font-semibold text-white">{leadership.team.heading}</h3>
            <p className="mt-3 leading-relaxed text-white/75">{leadership.team.body}</p>
          </div>

          <div className="mt-14">
            <h3 className="font-display text-2xl font-semibold text-white">{leadership.pastors.heading}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-white/75">{leadership.pastors.body}</p>
            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
              {leadership.pastors.people.map((person) => (
                <li key={person.name}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-frame bg-white/5">
                    <MediaImage
                      src={person.imageUrl}
                      alt={person.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                      style={{ objectPosition: person.imagePosition }}
                    />
                  </div>
                  <h4 className="mt-4 font-display text-xl leading-tight font-semibold text-white">{person.name}</h4>
                  <p className="mt-1 text-sm text-gold">{person.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* §2.4–2.5 mission and vision */}
      <section aria-label="Mission and vision" className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-16">
          {[
            ["Our mission", about.mission],
            ["Our vision", about.vision],
          ].map(([title, text]) => (
            <Reveal key={title}>
              <div className="gilt-rule w-16" aria-hidden />
              <h2 className="mt-6 font-display text-display-sm text-kingdom">{title}</h2>
              <p className="mt-4 font-display text-[1.375rem] leading-snug text-charcoal">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* §2.6 core values */}
      <section aria-labelledby="values" className="bg-champagne py-20 md:py-28">
        <div className="container-site">
          <h2 id="values" className="font-display text-display-md text-kingdom">
            Our core values
          </h2>
          <Stagger as="ul" className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {about.coreValues.map((v) => (
              <StaggerItem as="li" key={v.name} className="border-t border-kingdom/15 py-6">
                <h3 className="font-display text-2xl font-semibold text-kingdom">{v.name}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/85">{v.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-site flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-display-sm text-kingdom">Worship, grow and serve with us.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/branches">Find a branch</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/ministries">Explore our ministries</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <article>
      <div className="relative aspect-[4/5] w-full max-w-[14rem] overflow-hidden rounded-frame bg-white/5">
        <MediaImage
          src={leader.imageUrl ?? "/placeholders/portrait-founder.svg"}
          alt={leader.imageUrl ? leader.imageAlt : `Portrait to be supplied for ${leaderName(leader)}`}
          fill
          sizes="14rem"
          style={{ objectPosition: leader.imagePosition }}
        />
      </div>
      <h3 className="mt-6 font-display text-3xl leading-tight font-semibold text-white">{leaderName(leader)}</h3>
      <p className="mt-1 text-sm font-semibold text-gold">{leader.role}</p>
      <p className="mt-4 leading-relaxed text-white/75">{leader.bio}</p>
      <Pending as="p" value={leader.bioPending} className="mt-3 block text-sm text-white/55" />
    </article>
  );
}
