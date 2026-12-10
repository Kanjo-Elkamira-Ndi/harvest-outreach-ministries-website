import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import { getEventBySlug, getPublishedEventSlugs } from "@/server/queries/events";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { Pending } from "@/components/shared/pending";
import { JsonLd } from "@/lib/seo";
import { formatDateRange, toISODate } from "@/lib/dates";
import { site } from "@/content/site";

export async function generateStaticParams() {
  const slugs = await getPublishedEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${slug}` },
    openGraph: { title: event.title, description: event.summary, type: "website" },
  };
}

export default function EventDetailPage({ params }: PageProps<"/events/[slug]">) {
  return (
    <Suspense fallback={<EventDetailSkeleton />}>
      <EventDetail params={params} />
    </Suspense>
  );
}

function EventDetailSkeleton() {
  return (
    <div className="bg-kingdom pt-36 pb-24 md:pt-48" aria-busy="true" aria-label="Loading event">
      <div className="container-site space-y-6">
        <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
        <div className="h-16 max-w-2xl animate-pulse rounded bg-white/10" />
        <div className="h-6 max-w-xl animate-pulse rounded bg-white/10" />
      </div>
    </div>
  );
}

async function EventDetail({ params }: { params: PageProps<"/events/[slug]">["params"] }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const ended = event.hasEnded;
  const canRegister = event.registrationOpen && !ended && event.programs.length === 0;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          description: event.summary,
          startDate: toISODate(event.startDate),
          endDate: event.endDate ? toISODate(event.endDate) : undefined,
          eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: { "@type": "Place", name: event.venue ?? site.name, address: `${site.city}, ${site.country}` },
          organizer: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <header className="on-dark relative isolate overflow-hidden bg-kingdom pt-36 pb-16 text-white md:pt-48 md:pb-24">
        <div className="absolute inset-0 -z-10 opacity-50">
          <MediaImage src={event.imageUrl} alt="" fill sizes="100vw" preload tag={false} />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,12,45,.95),rgba(26,12,45,.7))]" aria-hidden />
        <div className="container-site">
          <Link href={event.parent ? `/events/${event.parent.slug}` : "/events"} className="group inline-flex items-center gap-2 text-sm font-semibold text-gold">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
            <span className="link-underline">{event.parent ? event.parent.title : "All events"}</span>
          </Link>
          <h1 className="mt-6 max-w-4xl font-display text-display-lg">{event.title}</h1>
          {event.titleFr ? (
            <p lang="fr" className="mt-3 font-display text-2xl text-champagne/75 italic">
              {event.titleFr}
            </p>
          ) : null}
          {event.theme ? (
            <p className="mt-6 font-display text-3xl text-champagne">
              <span className="mr-3 font-sans text-sm font-semibold text-gold">Theme</span>
              {event.theme}
              {event.themeFr ? (
                <span lang="fr" className="ml-3 text-xl text-white/55 italic">
                  {event.themeFr}
                </span>
              ) : null}
            </p>
          ) : null}
          <p className="mt-6 max-w-2xl text-lg text-white/80 md:text-xl">{event.summary}</p>
          <dl className="mt-10 grid max-w-3xl gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div className="flex gap-3">
              <CalendarDays className="mt-0.5 size-5 text-gold" aria-hidden />
              <div><dt className="sr-only">Dates</dt><dd>{formatDateRange(event.startDate, event.endDate)}</dd></div>
            </div>
            {event.timeLabel ? (
              <div className="flex gap-3">
                <Clock className="mt-0.5 size-5 text-gold" aria-hidden />
                <div><dt className="sr-only">Time</dt><dd><Pending value={event.timeLabel} /></dd></div>
              </div>
            ) : null}
            {event.venue ? (
              <div className="flex gap-3">
                <MapPin className="mt-0.5 size-5 text-gold" aria-hidden />
                <div><dt className="sr-only">Venue</dt><dd><Pending value={event.venue} /></dd></div>
              </div>
            ) : null}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            {canRegister ? (
              <Button asChild variant="gold" size="lg"><Link href={`/register?event=${event.slug}`}>Book a seat</Link></Button>
            ) : null}
            <Button asChild variant="light" size="lg"><Link href="/contact">Contact the organisers</Link></Button>
          </div>
          {ended ? <p className="mt-10 text-white/70">This event has ended.</p> : null}
        </div>
      </header>

      <section className="bg-white py-16 md:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="prose-ministry">
              {event.description.split(/\n{2,}/).map((para, i) => (
                <Pending key={i} as="p" value={para} className="block" />
              ))}
            </div>
            {event.speakers ? (
              <div className="mt-10 border-t border-hairline pt-6">
                <h2 className="text-sm font-semibold text-gold-deep">Speakers</h2>
                <div className="mt-2 space-y-1 text-lg text-charcoal">
                  {event.speakers.split("\n").map((line) => (
                    <Pending key={line} as="p" value={line} className="block" />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {event.programs.length > 0 ? (
            <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="programmes">
              <h2 id="programmes" className="font-display text-display-sm text-kingdom">Programmes</h2>
              <p className="mt-2 text-stone">Register for each programme you plan to attend.</p>
              <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
                {event.programs.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-4 py-5">
                    <Link href={`/events/${p.slug}`} className="link-underline font-display text-xl font-semibold text-kingdom">{p.title}</Link>
                    {p.registrationOpen && !ended ? (
                      <Button asChild size="sm"><Link href={`/register?event=${p.slug}`}>Book<span className="sr-only"> {p.title}</span></Link></Button>
                    ) : null}
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </section>
    </article>
  );
}
