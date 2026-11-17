import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { EventListItem } from "@/server/queries/events";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { Pending } from "@/components/shared/pending";
import { datePlate, formatDateRange, toISODate } from "@/lib/dates";
import { cn } from "@/lib/utils";

/**
 * Editorial event listing row (FR-09): date, title, time, description,
 * image and a direct Register / Book Seat button (FR-11).
 *
 * Layout: phones get a compact image strip beside the date plate so a list of
 * events stays scannable; from tablet up the row reads left-to-right
 * date → image → details → actions.
 */
export function EventRow({ event }: { event: EventListItem }) {
  const plate = datePlate(event.startDate, event.endDate, event.inSession && !event.endDate);
  const href = `/events/${event.slug}`;
  return (
    <article className="group relative isolate grid grid-cols-1 gap-y-4 border-t border-hairline py-8 md:grid-cols-[8rem_12rem_1fr_auto] md:items-center md:gap-x-10 md:py-10">
      {/* Hover wash that bleeds slightly beyond the text column */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -inset-x-4 -z-10 rounded-sm bg-champagne-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:-inset-x-6"
      />

      <div aria-hidden className="flex items-baseline gap-3 md:block">
        <div
          className={cn(
            "font-display leading-none font-semibold text-royal",
            plate.isRange || plate.primary === "Now" ? "text-[2.25rem] md:text-[2.75rem]" : "text-[2.75rem] md:text-6xl",
          )}
        >
          {plate.primary}
        </div>
        <div className="text-[0.8125rem] font-semibold text-gold-deep md:mt-2">{plate.secondary}</div>
      </div>

      <div className="relative order-3 aspect-[21/9] overflow-hidden rounded-frame md:order-none md:aspect-[4/3]">
        <MediaImage
          src={event.imageUrl}
          alt={event.imageAlt ?? ""}
          fill
          sizes="(min-width: 768px) 12rem, 100vw"
          className="transition-transform duration-[900ms] ease-(--ease-gentle) group-hover:scale-[1.06]"
          tag={false}
        />
      </div>

      <div className="order-2 min-w-0 md:order-none">
        {event.parent ? (
          <p className="mb-1.5 text-[0.8125rem] font-medium text-stone">Part of {event.parent.title}</p>
        ) : event.inSession && event.endDate ? (
          <p className="mb-1.5 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-gold-deep">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-gold-deep" />
            </span>
            In session now
          </p>
        ) : null}
        <h3 className="font-display text-[1.625rem] leading-[1.1] font-semibold text-kingdom md:text-[1.875rem]">
          <Link
            href={href}
            className="transition-colors duration-300 after:absolute after:inset-0 group-hover:text-royal"
          >
            {event.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-xl leading-relaxed text-charcoal/80">{event.summary}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-stone">
          <time dateTime={toISODate(event.startDate)} className="font-medium text-charcoal/80">
            {formatDateRange(event.startDate, event.endDate)}
          </time>
          {event.timeLabel ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-gold-deep" aria-hidden />
              <Pending value={event.timeLabel} />
            </span>
          ) : null}
        </p>
      </div>

      <div className="relative z-10 order-4 flex items-center gap-5 md:order-none md:flex-col md:items-end md:gap-3">
        {event.registrationOpen ? (
          <Button asChild variant="primary" size="sm" className="h-11 px-5 md:h-10">
            <Link href={`/register?event=${event.slug}`}>
              Book a seat<span className="sr-only">: {event.title}</span>
            </Link>
          </Button>
        ) : null}
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-sm font-semibold text-royal md:text-[0.8125rem]"
          tabIndex={-1}
          aria-hidden
        >
          <span className="link-underline">Details</span>
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
