import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUpcomingEvents, getUpcomingProgrammes } from "@/server/queries/events";
import { PageHero } from "@/components/shared/page-hero";
import { EventRow } from "@/components/shared/event-row";
import { Reveal } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";
import { formatDateRange } from "@/lib/dates";

export const metadata = pageMetadata({
  title: "Events",
  description: "Upcoming conferences, All Night Services and programmes at Harvest Outreach Ministries. Book your seat online.",
  path: "/events",
});

export default async function EventsPage() {
  const [programmes, parents] = await Promise.all([getUpcomingProgrammes(), getUpcomingEvents()]);
  const umbrellas = parents.filter((p) => p.programs.length > 0);
  return (
    <>
      <PageHero title="Events" intro="Upcoming conferences, prayer services and programmes. Book a seat and receive your registration reference instantly." />
      <section aria-label="Upcoming events" className="bg-white py-16 md:py-24">
        <div className="container-site">
          {umbrellas.map((u) => (
            <Link
              key={u.id}
              href={`/events/${u.slug}`}
              className="on-dark group relative mb-14 grid overflow-hidden rounded-lg bg-kingdom text-white md:grid-cols-[1fr_auto] md:items-end"
            >
              <div className="gilt-edge absolute inset-y-0 left-0 w-[4px]" aria-hidden />
              <div className="p-7 md:p-10">
                <p className="label-gold">
                  {formatDateRange(u.startDate, u.endDate)}
                </p>
                <h2 className="mt-3 max-w-2xl font-display text-display-sm text-white transition-colors group-hover:text-champagne">
                  {u.title}
                </h2>
                <p className="mt-3 max-w-2xl text-white/70">
                  {u.programs.length} programmes: {u.programs.map((p) => p.title).join(", ")}. Book each one you
                  plan to attend below.
                </p>
              </div>
              <span className="flex items-center gap-2 px-7 pb-7 text-sm font-semibold text-gold md:p-10">
                <span className="link-underline">Conference details</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
          <div className="border-b border-hairline">
            {programmes.length === 0 ? (
              <p className="border-t border-hairline py-10 text-stone">There are no upcoming events right now. Please check back soon.</p>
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
    </>
  );
}
