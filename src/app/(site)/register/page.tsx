import { Suspense } from "react";
import { randomUUID } from "node:crypto";
import { connection } from "next/server";
import Link from "next/link";
import { getUpcomingProgrammes } from "@/server/queries/events";
import { PageHero } from "@/components/shared/page-hero";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal } from "@/components/motion/reveal";
import { formatDateRange } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";
import { RegistrationForm, type RegistrationProgramme } from "./registration-form";

export const metadata = pageMetadata({
  title: "Register for an Event | Harvest Tribe Global",
  description: "Register for The Gathering of Kingdom Lions 2.0 and other Harvest Tribe Global programmes.",
  path: "/register",
});

export default function RegisterPage({ searchParams }: PageProps<"/register">) {
  return (
    <>
      <PageHero
        title="Register for an event"
        intro="Choose a programme, complete a short form, and receive your registration reference straight away."
        image={{
          src: "/media/founders/apostle-ministering.jpg",
          alt: "Apostle Westley Munyah ministering during a service",
          position: "42% 35%",
        }}
      />
      <Suspense fallback={<RegisterSkeleton />}>
        <RegisterContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function RegisterContent({ searchParams }: { searchParams: PageProps<"/register">["searchParams"] }) {
  // Request-time only: each render gets its own idempotency key, and the form
  // must never be frozen into the static shell.
  await connection();
  const params = await searchParams;
  const requested = typeof params.event === "string" ? params.event : undefined;
  const programmes = await getUpcomingProgrammes();

  // The form's idempotency key is generated per request. Reading searchParams
  // already makes this page dynamic, so every visitor gets a distinct key and
  // a double-submit still resolves to the same registration.
  const idempotencyKey = randomUUID();
  const list: RegistrationProgramme[] = programmes.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    startDate: p.startDate,
    endDate: p.endDate,
    timeLabel: p.timeLabel,
    venue: p.venue,
  }));
  const selected = requested ? programmes.find((p) => p.slug === requested) : undefined;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {selected ? (
            <div className="mb-8 rounded-lg border border-royal/15 bg-royal-100/40 p-5">
              <p className="label-gold">You are registering for</p>
              <p className="mt-1 font-display text-2xl font-semibold text-kingdom">{selected.title}</p>
              <p className="text-sm text-stone">
                {formatDateRange(selected.startDate, selected.endDate)}
                {selected.timeLabel ? ` · ${selected.timeLabel}` : ""}
              </p>
            </div>
          ) : null}
          {programmes.length === 0 ? (
            <div className="rounded-lg border border-dashed bg-champagne-50 p-6">
              <h2 className="font-display text-2xl font-semibold text-kingdom">No programmes are open right now</h2>
              <p className="mt-2 text-stone">
                New programmes are announced on the{" "}
                <Link href="/events" className="link-underline text-royal">
                  Events page
                </Link>
                . You can also{" "}
                <Link href="/contact" className="link-underline text-royal">
                  contact us
                </Link>{" "}
                for help.
              </p>
            </div>
          ) : (
            <RegistrationForm
              programmes={list}
              defaultEventId={selected?.id}
              idempotencyKey={idempotencyKey}
            />
          )}
        </div>
        <div className="lg:col-span-5">
          <h2 className="font-display text-display-sm text-kingdom">Programmes open for registration</h2>
          <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
            {programmes.map((p) => (
              <li key={p.id} className="py-4">
                <Link
                  href={`/events/${p.slug}`}
                  className="link-underline font-display text-xl font-semibold text-kingdom"
                >
                  {p.title}
                </Link>
                <p className="text-sm text-stone">{formatDateRange(p.startDate, p.endDate)}</p>
                {p.timeLabel ? <p className="text-sm text-stone">{p.timeLabel}</p> : null}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-stone">
            One registration reserves one seat. If a programme reaches capacity, registration closes
            automatically and you can contact us for help.
          </p>
        </div>

        <figure className="lg:col-span-12">
          <ImageReveal className="relative aspect-[21/8] rounded-frame shadow-soft">
            <div className="relative h-full w-full">
              <MediaImage
                src="/media/services/candlelight-worship.jpg"
                alt="A congregation worshipping with raised candles"
                fill
                sizes="100vw"
                style={{ objectPosition: "50% 45%" }}
              />
            </div>
          </ImageReveal>
          <figcaption className="mt-3 text-sm text-stone">
            Gather with believers for worship, teaching and prayer.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function RegisterSkeleton() {
  return (
    <section className="bg-white py-16 md:py-24" aria-busy="true" aria-label="Loading registration form">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="h-14 animate-pulse rounded bg-muted" />
          <div className="h-11 animate-pulse rounded bg-muted" />
          <div className="h-11 animate-pulse rounded bg-muted" />
          <div className="h-11 w-52 animate-pulse rounded-full bg-muted" />
        </div>
        <div className="h-64 animate-pulse rounded bg-muted lg:col-span-5" />
      </div>
    </section>
  );
}
