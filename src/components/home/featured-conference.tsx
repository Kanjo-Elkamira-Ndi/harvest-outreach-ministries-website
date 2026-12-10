import Link from "next/link";
import { getFeaturedEvent } from "@/server/queries/events";
import { Button } from "@/components/ui/button";
import { Parallax, Reveal } from "@/components/motion/reveal";
import { MediaImage } from "@/components/shared/media-image";
import { formatDateRange } from "@/lib/dates";

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const DAY = 86_400_000;

function joinNames(names: string[]) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/**
 * The December 2026 headline programme (FR-10), set as an editorial feature.
 * Booking per programme lives in the Upcoming events list directly below, so
 * this section states the facts once instead of repeating that list.
 */
export async function FeaturedConference() {
  const event = await getFeaturedEvent();
  if (!event) return null;

  const start = event.startDate;
  const end = event.endDate ?? event.startDate;
  const sameMonth = start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear();
  const days = Math.round((end.getTime() - start.getTime()) / DAY) + 1;

  const facts = [
    { term: "Duration", detail: days > 1 ? `${days} days` : "One day" },
    ...(event.theme ? [{ term: "Theme", detail: event.theme }] : []),
    { term: "For", detail: "Believers, ministers and Kingdom leaders" },
  ];

  return (
    <section
      aria-labelledby="featured-title"
      className="on-dark relative isolate overflow-hidden bg-kingdom py-24 text-white md:py-36"
    >
      <Parallax className="absolute inset-0 -z-10 opacity-70" distance={60}>
        <div className="relative h-full w-full">
          <MediaImage src={event.imageUrl} alt="" fill sizes="100vw" tag={false} />
        </div>
      </Parallax>
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,12,45,.97)_0%,rgba(26,12,45,.82)_50%,rgba(26,12,45,.5)_100%)]"
        aria-hidden
      />
      <div className="gilt-edge absolute inset-y-0 left-0 hidden w-[5px] opacity-70 md:block" aria-hidden />

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="label-gold">Featured programme</p>
          <p className="mt-6 font-display leading-[0.82] font-semibold text-gold" aria-label={formatDateRange(start, event.endDate)}>
            <span className="block text-[clamp(5.5rem,3rem+9vw,11.5rem)] tracking-[-0.035em]" aria-hidden>
              {sameMonth ? `${start.getUTCDate()}–${end.getUTCDate()}` : formatDateRange(start, end)}
            </span>
            <span className="mt-5 block text-[2rem] font-medium tracking-normal text-champagne md:text-[2.5rem]" aria-hidden>
              {monthYear.format(start)}
            </span>
          </p>

          <dl className="mt-12 max-w-sm border-t border-gold/30">
            {facts.map((f) => (
              <div key={f.term} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-white/10 py-3.5">
                <dt className="text-sm text-white/55">{f.term}</dt>
                <dd className="text-[0.9375rem] font-medium text-white/90">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="flex flex-col lg:col-span-7 lg:pt-8">
          <Reveal delay={0.1}>
            <h2 id="featured-title" className="font-display text-display-lg text-white">
              {event.title}
            </h2>
            {event.titleFr ? (
              <p lang="fr" className="mt-3 font-display text-2xl text-champagne/80 italic">
                {event.titleFr}
              </p>
            ) : null}
            {event.theme ? (
              <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-sm font-semibold text-gold">Theme</span>
                <span className="font-display text-3xl text-white">{event.theme}</span>
                {event.themeFr ? (
                  <span lang="fr" className="font-display text-xl text-white/60 italic">
                    {event.themeFr}
                  </span>
                ) : null}
              </p>
            ) : null}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{event.summary}</p>
            {event.programs.length > 0 ? (
              <p className="mt-5 max-w-xl leading-relaxed text-white/65">
                Programmes include {joinNames(event.programs.map((p) => p.title))}. Register for each one you
                plan to attend.
              </p>
            ) : null}
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-12">
            <Button asChild variant="gold" size="lg">
              <Link href="/register">Register now</Link>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href={`/events/${event.slug}`}>Event details</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
