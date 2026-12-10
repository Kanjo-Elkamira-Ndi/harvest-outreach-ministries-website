import Link from "next/link";
import { getUpcomingProgrammes } from "@/server/queries/events";
import { PageHero, PhaseNotice } from "@/components/shared/page-hero";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal } from "@/components/motion/reveal";
import { formatDateRange } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Register for an Event | Harvest Tribe Global",
  description: "Register for The Gathering of Kingdom Lions 2.0 and other Harvest Tribe Global programmes.",
  path: "/register",
});

/**
 * Phase 1 shell. The registration form (FR-15 – FR-25) is built in Phase 3;
 * this page already lists the programmes the form will offer (FR-18).
 */
export default async function RegisterPage() {
  const programmes = await getUpcomingProgrammes();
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
      <section className="bg-white py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <PhaseNotice title="Online registration opens in the next build phase">
              The registration form, validation, duplicate-submission protection and HOMY-YYYY-NNNN reference numbers
              are scheduled for Phase 3 of development. The programmes below are live from the database.
            </PhaseNotice>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-display-sm text-kingdom">Programmes open for registration</h2>
            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              {programmes.map((p) => (
                <li key={p.id} className="py-4">
                  <Link href={`/events/${p.slug}`} className="link-underline font-display text-xl font-semibold text-kingdom">{p.title}</Link>
                  <p className="text-sm text-stone">{formatDateRange(p.startDate, p.endDate)}</p>
                </li>
              ))}
            </ul>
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
    </>
  );
}
