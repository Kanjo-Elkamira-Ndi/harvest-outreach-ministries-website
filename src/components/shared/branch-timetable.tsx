import { MapPin, Navigation } from "lucide-react";
import type { BranchWithServices } from "@/server/queries/branches";
import { Pending } from "@/components/shared/pending";
import { formatServiceRange, timeZoneLabel, weekdayLabel } from "@/lib/dates";

type Service = BranchWithServices["services"][number];

function ServiceLine({ s }: { s: Service }) {
  return (
    <div>
      <div className="font-medium text-charcoal">{s.type === "MIDWEEK" ? weekdayLabel(s.dayOfWeek) : s.name}</div>
      <div className="text-stone lining-nums tabular-nums">
        {s.type === "OTHER" ? `${weekdayLabel(s.dayOfWeek)}, ` : null}
        {formatServiceRange(s.startTime, s.endTime)}
      </div>
    </div>
  );
}

function Directions({ branch }: { branch: BranchWithServices }) {
  if (!branch.mapUrl) return <span className="text-sm text-stone">Map link coming soon</span>;
  return (
    <a
      href={branch.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 text-sm font-semibold text-royal"
    >
      <Navigation className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      <span className="link-underline">Get directions</span>
      <span className="sr-only">to {branch.name} (opens in a new tab)</span>
    </a>
  );
}

/**
 * Branch service timetable (FR-56/57). A real <table> from tablet up — the
 * content genuinely is tabular — and a stacked list on phones.
 */
export function BranchTimetable({ branches }: { branches: BranchWithServices[] }) {
  const zones = [...new Set(branches.map((b) => timeZoneLabel(b.timezone)))];
  return (
    <div>
      <table className="hidden w-full border-collapse text-left md:table">
        <caption className="sr-only">Service times for each branch</caption>
        <thead>
          <tr className="border-b border-kingdom/80 text-sm text-stone">
            <th scope="col" className="w-[28%] py-4 pr-6 font-semibold">Branch</th>
            <th scope="col" className="w-[16%] py-4 pr-6 font-semibold">Mid-week service</th>
            <th scope="col" className="w-[22%] py-4 pr-6 font-semibold">Sunday services</th>
            <th scope="col" className="w-[18%] py-4 pr-6 font-semibold">Special service</th>
            <th scope="col" className="py-4 font-semibold"><span className="sr-only">Directions</span></th>
          </tr>
        </thead>
        <tbody>
          {branches.map((b) => {
            const midweek = b.services.filter((s) => s.type === "MIDWEEK");
            const sunday = b.services.filter((s) => s.type === "SUNDAY");
            const other = b.services.filter((s) => s.type === "OTHER");
            return (
              <tr key={b.id} className="border-b border-hairline align-top transition-colors hover:bg-champagne-50/70">
                <th scope="row" className="py-7 pr-6 font-normal">
                  <div className="font-display text-2xl leading-tight font-semibold text-kingdom">{b.name}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-stone">
                    <MapPin className="size-3.5 text-gold-deep" aria-hidden />
                    <Pending value={b.location} />
                  </div>
                </th>
                <td className="py-7 pr-6">
                  <div className="space-y-3">{midweek.map((s) => <ServiceLine key={s.id} s={s} />)}</div>
                </td>
                <td className="py-7 pr-6">
                  <div className="grid gap-4 lg:grid-cols-2">{sunday.map((s) => <ServiceLine key={s.id} s={s} />)}</div>
                </td>
                <td className="py-7 pr-6">
                  <div className="space-y-3">{other.map((s) => <ServiceLine key={s.id} s={s} />)}</div>
                </td>
                <td className="py-7 text-right whitespace-nowrap">
                  <Directions branch={b} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ul className="divide-y divide-hairline border-y border-hairline md:hidden">
        {branches.map((b) => (
          <li key={b.id} className="py-7">
            <h3 className="font-display text-2xl font-semibold text-kingdom">{b.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-stone">
              <MapPin className="size-3.5 text-gold-deep" aria-hidden />
              <Pending value={b.location} />
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 text-[0.9375rem]">
              <div>
                <dt className="text-xs font-semibold text-gold-deep">Mid-week</dt>
                <dd className="mt-1 space-y-2">
                  {b.services.filter((s) => s.type === "MIDWEEK").map((s) => <ServiceLine key={s.id} s={s} />)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-gold-deep">Sunday</dt>
                <dd className="mt-1 space-y-3">
                  {b.services.filter((s) => s.type === "SUNDAY").map((s) => <ServiceLine key={s.id} s={s} />)}
                </dd>
              </div>
              {b.services.some((s) => s.type === "OTHER") ? (
                <div className="col-span-2">
                  <dt className="text-xs font-semibold text-gold-deep">Special service</dt>
                  <dd className="mt-1 space-y-3">
                    {b.services.filter((s) => s.type === "OTHER").map((s) => <ServiceLine key={s.id} s={s} />)}
                  </dd>
                </div>
              ) : null}
            </dl>
            <div className="mt-5">
              <Directions branch={b} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-stone">
        All times are local time ({zones.join(", ")}).
      </p>
    </div>
  );
}
