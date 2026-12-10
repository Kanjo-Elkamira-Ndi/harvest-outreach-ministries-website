import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUpcomingEvents, getUpcomingProgrammes } from "@/server/queries/events";
import { eventsPage, seo } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { MediaImage } from "@/components/shared/media-image";
import { EventRow } from "@/components/shared/event-row";
import { YouTubeLink } from "@/components/shared/youtube-link";
import { Reveal } from "@/components/motion/reveal";
import { formatDateRange } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.events, path: "/events" });

/** Events — content guide §5. */
export default async function EventsPage() {
  const [programmes, parents] = await Promise.all([getUpcomingProgrammes(), getUpcomingEvents()]);
  const featured = parents.filter((p) => p.isFeatured || p.programs.length > 0);

  return (
    <>
      <PageHero
        title={eventsPage.heading}
        crumbs={[{ label: "Events" }]}
        intro={eventsPage.intro[0]}
        image={{
          src: "/media/services/candlelight-service-2.jpg",
          alt: "A congregation gathered for an evening service",
          position: "50% 55%",
        }}
      />

      <section aria-label="Upcoming events" className="bg-white py-16 md:py-24">
        <div className="container-site">
          <p className="max-w-2xl text-lg leading-relaxed text-stone">{eventsPage.intro[1]}</p>

          {featured.map((u) => (
            <Link
              key={u.id}
              href={`/events/${u.slug}`}
              className="on-dark group relative isolate mt-12 grid overflow-hidden rounded-lg bg-kingdom text-white md:grid-cols-[1fr_auto] md:items-end"
            >
              <div className="absolute inset-0 -z-20">
                <MediaImage
                  src={u.imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  tag={false}
                  className="opacity-60"
                  style={{ objectPosition: "50% 45%" }}
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,12,45,.96)_0%,rgba(26,12,45,.82)_55%,rgba(26,12,45,.5)_100%)]"
              />
              <div className="gilt-edge absolute inset-y-0 left-0 w-[4px]" aria-hidden />
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(212,175,55,.18),transparent_60%)]"
              />
              <div className="relative p-7 md:p-10">
                <p className="label-gold">Featured event, {formatDateRange(u.startDate, u.endDate)}</p>
                <h2 className="mt-3 max-w-2xl font-display text-display-md text-white transition-colors group-hover:text-champagne">
                  {u.title}
                </h2>
                {u.titleFr ? (
                  <p lang="fr" className="mt-2 font-display text-xl text-white/60 italic">
                    {u.titleFr}
                  </p>
                ) : null}
                {u.theme ? (
                  <p className="mt-5 font-display text-2xl text-champagne">
                    <span className="mr-3 font-sans text-sm font-semibold text-gold">Theme</span>
                    {u.theme}
                    {u.themeFr ? (
                      <span lang="fr" className="ml-3 text-lg text-white/55 italic">
                        {u.themeFr}
                      </span>
                    ) : null}
                  </p>
                ) : null}
                {u.programs.length > 0 ? (
                  <p className="mt-4 max-w-2xl text-white/70">
                    Programmes: {u.programs.map((p) => p.title).join(", ")}. Book each one you plan to attend below.
                  </p>
                ) : null}
              </div>
              <span className="relative flex items-center gap-2 px-7 pb-7 text-sm font-semibold text-gold md:p-10">
                <span className="link-underline">Event details</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}

          <div className="mt-14 border-b border-hairline">
            {programmes.length === 0 ? (
              <p className="border-t border-hairline py-10 text-stone">
                There are no upcoming events right now. Please check back soon.
              </p>
            ) : (
              programmes.map((e, i) => (
                <Reveal key={e.id} delay={Math.min(i * 0.05, 0.2)} y={16}>
                  <EventRow event={e} />
                </Reveal>
              ))
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="other" className="bg-champagne-50 py-16 md:py-20">
        <div className="container-site grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 id="other" className="font-display text-display-sm text-kingdom">
              {eventsPage.other.heading}
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal/85">{eventsPage.other.body}</p>
          </div>
          <div>
            <h2 className="font-display text-display-sm text-kingdom">{eventsPage.past.heading}</h2>
            <p className="mt-4 leading-relaxed text-charcoal/85">{eventsPage.past.body}</p>
            <div className="mt-6">
              <YouTubeLink label={eventsPage.past.cta} variant="primary" className="text-sm text-stone" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
