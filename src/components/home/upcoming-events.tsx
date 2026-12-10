import { getUpcomingProgrammes } from "@/server/queries/events";
import { home } from "@/content/site";
import { EventRow } from "@/components/shared/event-row";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";

/** Featured upcoming events with direct booking (FR-06, FR-09, FR-11). */
export async function UpcomingEvents() {
  const events = await getUpcomingProgrammes(5);
  return (
    <section aria-labelledby="events-title" className="bg-white py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          id="events-title"
          title={home.events.heading}
          intro={home.events.body}
          action={{ href: "/events", label: home.events.cta }}
        />
        <div className="mt-12 border-b border-hairline">
          {events.length === 0 ? (
            <p className="border-t border-hairline py-10 text-stone">
              New programmes will be announced here soon.
            </p>
          ) : (
            events.map((e, i) => (
              <Reveal key={e.id} delay={Math.min(i * 0.06, 0.24)} y={16}>
                <EventRow event={e} />
              </Reveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
