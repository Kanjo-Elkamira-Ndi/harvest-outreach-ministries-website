import Link from "next/link";
import { founders, harvestTribeGlobal } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Pending } from "@/components/shared/pending";
import { Reveal } from "@/components/motion/reveal";

/** Announces the upcoming USA branch (FR-63). */
export function HarvestTribeGlobalFeature() {
  return (
    <section aria-labelledby="htg-title" className="on-dark relative isolate overflow-hidden bg-kingdom py-24 text-white md:py-36">
      <GlobeArt className="absolute top-1/2 -right-40 -z-10 size-[44rem] -translate-y-1/2 opacity-70 md:-right-24 lg:right-0" />
      <div className="container-site">
        <Reveal className="max-w-2xl">
          <p className="label-gold">Coming soon to the USA</p>
          <h2 id="htg-title" className="mt-5 font-display text-display-xl text-white">
            {harvestTribeGlobal.name}
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-white/85">{harvestTribeGlobal.summary}</p>
          <Pending as="p" value={harvestTribeGlobal.description} className="mt-4 block leading-relaxed text-white/70" />
          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-6 border-t border-white/15 pt-6">
            <div>
              <dt className="text-sm font-semibold text-gold">Founders</dt>
              <dd className="mt-1 text-white/85">{founders.basedIn}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold">Expected launch</dt>
              <dd className="mt-1 text-white/85">
                <Pending value={harvestTribeGlobal.expectedLaunch} />
              </dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/harvest-tribe-global#notify">Get launch updates</Link>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="/harvest-tribe-global">About Harvest Tribe Global</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Line-drawn globe; meridians drift slowly (paused for reduced motion). */
function GlobeArt({ className }: { className?: string }) {
  const meridians = [0.18, 0.36, 0.54, 0.72, 0.9];
  return (
    <svg viewBox="-260 -260 520 520" aria-hidden className={className} fill="none" stroke="#D4AF37">
      <defs>
        <radialGradient id="htg-glow">
          <stop offset="0" stopColor="#D4AF37" stopOpacity="0.28" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
        <clipPath id="htg-clip">
          <circle r="220" />
        </clipPath>
      </defs>
      <circle r="250" fill="url(#htg-glow)" stroke="none" />
      <circle r="220" strokeOpacity="0.55" strokeWidth="1.2" />
      <g clipPath="url(#htg-clip)">
        {[-2, -1, 0, 1, 2].map((i) => (
          <line key={i} x1="-230" x2="230" y1={i * 70} y2={i * 70} strokeOpacity="0.18" />
        ))}
        <g className="globe-drift">
          {meridians.map((f) => (
            <ellipse key={f} rx={220 * f} ry="220" strokeOpacity="0.22" />
          ))}
        </g>
      </g>
      <circle cx="-62" cy="-58" r="4" fill="#D4AF37" stroke="none" />
      <circle cx="-62" cy="-58" r="12" strokeOpacity="0.6" className="globe-pulse" />
    </svg>
  );
}
