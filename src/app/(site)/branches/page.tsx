import Link from "next/link";
import { MapPin, Navigation } from "lucide-react";
import { congregations, getActiveBranches, type BranchWithServices } from "@/server/queries/branches";
import { about, branchesPage, contact, seo } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { MediaImage } from "@/components/shared/media-image";
import { Button } from "@/components/ui/button";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { formatServiceRange, timeZoneLabel, weekdayLabel } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.branches, path: "/branches" });

/** Our Branches — content guide §4 (FR-55 – FR-60). */
export default async function BranchesPage() {
  const branches = await getActiveBranches();
  const headquarters = branches.find((b) => b.isHeadquarters);
  const local = congregations(branches);

  return (
    <>
      <PageHero
        title={branchesPage.heading}
        crumbs={[{ label: "Our branches" }]}
        intro={branchesPage.intro}
        image={{ src: about.branchPhoto.url, alt: about.branchPhoto.alt, position: "50% 55%" }}
      />

      {headquarters ? (
        <section id="headquarters" aria-labelledby="hq" className="on-dark scroll-mt-24 bg-kingdom-900 text-white">
          <div className="container-site grid gap-10 py-16 md:grid-cols-12 md:py-20">
            <div className="md:col-span-7">
              <p className="label-gold">Headquarters</p>
              <h2 id="hq" className="mt-3 font-display text-display-md text-white">
                {headquarters.name}
              </h2>
              {headquarters.description ? (
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{headquarters.description}</p>
              ) : null}
            </div>
            <dl className="space-y-5 border-t border-white/15 pt-6 md:col-span-4 md:col-start-9 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <div>
                <dt className="text-sm font-semibold text-gold">Location</dt>
                <dd className="mt-1">{headquarters.location}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-gold">Address</dt>
                <dd className="mt-1">
                  <Pending value={headquarters.address ?? contact.address} />
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-gold">Contact</dt>
                <dd className="mt-1">
                  <Pending value={contact.email} />
                </dd>
              </div>
            </dl>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="cameroon" className="bg-white py-20 md:py-24">
        <div className="container-site">
          <h2 id="cameroon" className="font-display text-display-md text-kingdom">
            Our branches in Yaoundé, Cameroon
          </h2>
          <p className="mt-3 text-stone">All service times are Cameroon local time ({timeZoneLabel("Africa/Douala")}).</p>

          <figure className="mt-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  src: "/media/church/hand-of-god-damas.jpg",
                  alt: "The Hand of God – Land of Grace and Mercy branch building in Damas",
                  position: "50% 55%",
                },
                {
                  src: "/media/founders/christian gathering Acacia.jpg",
                  alt: "A congregation gathered for worship at the Acacia branch",
                  position: "50% 45%",
                },
                {
                  src: "/media/founders/christain gathering at Damas.jpg",
                  alt: "A congregation gathered for worship at the Damas branch",
                  position: "50% 45%",
                },
                {
                  src: "/media/founders/gathering acacia.jpg",
                  alt: "A church gathering in Acacia",
                  position: "50% 45%",
                },
                {
                  src: "/media/founders/christian gathering.jpg",
                  alt: "A congregation gathered for a church service",
                  position: "50% 45%",
                },
                {
                  src: "/media/founders/choir ministrationj.jpg",
                  alt: "The choir ministering during a service",
                  position: "50% 45%",
                },
              ].map((img) => (
                <ImageReveal key={img.src} className="relative aspect-[4/3] rounded-frame shadow-soft">
                  <div className="relative h-full w-full">
                    <MediaImage
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 640px) 30vw, 100vw"
                      style={{ objectPosition: img.position }}
                    />
                  </div>
                </ImageReveal>
              ))}
            </div>
            <figcaption className="mt-3 text-sm text-stone">
              Worship, teaching and fellowship across our branches.
            </figcaption>
          </figure>

          <div className="mt-12 space-y-16 md:space-y-20">
            {local.map((b, i) => (
              <BranchFeature key={b.id} branch={b} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="visit" className="bg-champagne py-20 md:py-24">
        <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="visit" className="font-display text-display-md text-kingdom">
              {branchesPage.visit.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{branchesPage.visit.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/contact">Contact us</Link>
            </Button>
            <Button asChild variant="outline" className="bg-transparent">
              <Link href="/events">View events</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function BranchFeature({ branch: b, flip }: { branch: BranchWithServices; flip: boolean }) {
  const midweek = b.services.filter((s) => s.type === "MIDWEEK");
  const sunday = b.services.filter((s) => s.type === "SUNDAY");
  const other = b.services.filter((s) => s.type === "OTHER");
  return (
    <Reveal as="div">
      <article id={b.slug} aria-labelledby={`b-${b.slug}`} className="grid scroll-mt-28 gap-10 border-t border-hairline pt-12 lg:grid-cols-12 lg:gap-14">
        <div className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-frame shadow-soft">
            <MediaImage
              src={b.imageUrl ?? "/placeholders/branch-arches.svg"}
              alt={b.imageUrl ? `${b.name} branch building` : `Photograph of ${b.name} to be supplied`}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>
        </div>

        <div className={flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>
          {b.tagline ? <p className="label-gold">{b.tagline}</p> : null}
          <h3 id={`b-${b.slug}`} className="mt-2 font-display text-display-sm text-kingdom">
            {b.name}
          </h3>
          <p className="mt-2 flex items-center gap-2 text-stone">
            <MapPin className="size-4 text-gold-deep" aria-hidden />
            <span>
              {b.location}, {b.city}
              {b.establishedYear ? <span>, established {b.establishedYear}</span> : null}
            </span>
          </p>
          {b.description ? <p className="mt-5 leading-relaxed text-charcoal/85">{b.description}</p> : null}

          <dl className={other.length ? "mt-8 grid gap-6 border-t border-hairline pt-6 sm:grid-cols-3" : "mt-8 grid gap-6 border-t border-hairline pt-6 sm:grid-cols-2"}>
            <div>
              <dt className="text-sm font-semibold text-gold-deep">Midweek service</dt>
              {midweek.map((s) => (
                <dd key={s.id} className="mt-2">
                  <span className="block font-medium text-charcoal">{weekdayLabel(s.dayOfWeek)}</span>
                  <span className="text-stone lining-nums tabular-nums">{formatServiceRange(s.startTime, s.endTime)}</span>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold-deep">Sunday</dt>
              {sunday.map((s) => (
                <dd key={s.id} className="mt-2">
                  <span className="block font-medium text-charcoal">{s.name}</span>
                  <span className="text-stone lining-nums tabular-nums">{formatServiceRange(s.startTime, s.endTime)}</span>
                </dd>
              ))}
            </div>
            {other.length ? (
              <div>
                <dt className="text-sm font-semibold text-gold-deep">Special service</dt>
                {other.map((s) => (
                  <dd key={s.id} className="mt-2">
                    <span className="block font-medium text-charcoal">{s.name}</span>
                    <span className="block text-sm text-stone">{weekdayLabel(s.dayOfWeek)}</span>
                    <span className="text-stone lining-nums tabular-nums">{formatServiceRange(s.startTime, s.endTime)}</span>
                  </dd>
                ))}
              </div>
            ) : null}
          </dl>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-stone">
              <span className="font-semibold text-charcoal">Address: </span>
              <Pending value={b.address} />
            </p>
            {b.mapUrl ? (
              <Button asChild variant="outline" size="sm" className="h-10 shrink-0">
                <a href={b.mapUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation aria-hidden /> Get directions
                  <span className="sr-only">to {b.name} (opens in a new tab)</span>
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
