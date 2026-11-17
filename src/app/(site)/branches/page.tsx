import Link from "next/link";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { getActiveBranches, getBranchBySlug, groupByCountry } from "@/server/queries/branches";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { countryName, formatServiceRange, timeZoneLabel, weekdayLabel } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our branches",
  description: "Locations, mid-week services and Sunday service times for every Harvest Outreach Ministries branch.",
  path: "/branches",
});

export default async function BranchesPage() {
  const [branches, global] = await Promise.all([getActiveBranches(), getBranchBySlug("harvest-tribe-global")]);
  const groups = groupByCountry(branches);

  return (
    <>
      <PageHero title="Our branches" intro="Find the branch nearest to you, with its mid-week and Sunday service times." />
      {groups.map((g) => (
        <section key={g.countryCode} aria-labelledby={`country-${g.countryCode}`} className="bg-white py-20 md:py-24">
          <div className="container-site">
            <h2 id={`country-${g.countryCode}`} className="font-display text-display-md text-kingdom">
              {countryName(g.countryCode)}
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline lg:grid-cols-3">
              {g.branches.map((b) => (
                <Reveal key={b.id} as="div" className="flex flex-col bg-white p-7 md:p-9">
                  <article className="flex h-full flex-col" aria-labelledby={`b-${b.slug}`}>
                    <h3 id={`b-${b.slug}`} className="font-display text-3xl font-semibold text-kingdom">{b.name}</h3>
                    <p className="mt-2 flex items-center gap-2 text-stone">
                      <MapPin className="size-4 text-gold-deep" aria-hidden />
                      <span><Pending value={b.location} />, {b.city}</span>
                    </p>
                    <dl className="mt-8 space-y-5">
                      {(["MIDWEEK", "SUNDAY"] as const).map((type) => {
                        const list = b.services.filter((s) => (type === "MIDWEEK" ? s.type === "MIDWEEK" : s.type !== "MIDWEEK"));
                        return (
                          <div key={type}>
                            <dt className="text-sm font-semibold text-gold-deep">{type === "MIDWEEK" ? "Mid-week service" : "Sunday services"}</dt>
                            {list.map((s) => (
                              <dd key={s.id} className="mt-2">
                                <span className="block font-medium text-charcoal">{type === "MIDWEEK" ? weekdayLabel(s.dayOfWeek) : s.name}</span>
                                <span className="text-stone lining-nums tabular-nums">
                                  {formatServiceRange(s.startTime, s.endTime)} {timeZoneLabel(b.timezone)}
                                </span>
                              </dd>
                            ))}
                          </div>
                        );
                      })}
                    </dl>
                    <div className="mt-8 space-y-2 border-t border-hairline pt-6 text-sm">
                      {b.contactPhone ? (
                        <p className="flex items-center gap-2"><Phone className="size-4 text-gold-deep" aria-hidden /><Pending value={b.contactPhone} /></p>
                      ) : null}
                      {b.contactEmail ? (
                        <p className="flex items-center gap-2"><Mail className="size-4 text-gold-deep" aria-hidden />{b.contactEmail}</p>
                      ) : null}
                    </div>
                    <div className="mt-auto pt-8">
                      {b.mapUrl ? (
                        <Button asChild variant="outline" className="w-full">
                          <a href={b.mapUrl} target="_blank" rel="noopener noreferrer">
                            <Navigation aria-hidden /> Get directions
                            <span className="sr-only">to {b.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-sm text-stone">
              Map links currently open a search for the branch. Exact map pins will be added once the church confirms each address.
            </p>
          </div>
        </section>
      ))}

      {global && global.status === "COMING_SOON" ? (
        <section aria-labelledby="usa" className="on-dark bg-kingdom py-20 text-white md:py-24">
          <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-gold">United States, coming soon</p>
              <h2 id="usa" className="mt-3 font-display text-display-md">{global.name}</h2>
              <p className="mt-3 max-w-xl text-lg text-white/80">{global.description}</p>
            </div>
            <Button asChild variant="gold" size="lg"><Link href="/harvest-tribe-global">Learn more</Link></Button>
          </div>
        </section>
      ) : null}
    </>
  );
}
