import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MediaImage } from "@/components/shared/media-image";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export type HeroImage = {
  src: string;
  alt: string;
  /** CSS object-position for the crop, e.g. "50% 30%". */
  position?: string;
};

/**
 * Dark page header shared by inner pages; sits beneath the transparent nav.
 * Carries the two identity motifs — the round-headed arch (line art, right)
 * and the gilt fore-edge — so inner pages feel like the same house as the
 * homepage rather than a generic coloured band.
 */
export function PageHero({
  title,
  intro,
  label,
  crumbs,
  image,
  children,
  className,
}: {
  title: string;
  intro?: React.ReactNode;
  label?: string;
  /** Trail after "Home". Defaults to the page title. */
  crumbs?: Crumb[];
  /** Photograph behind the hero copy; a dark gradient keeps the text legible. */
  image?: HeroImage;
  children?: React.ReactNode;
  className?: string;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...(crumbs ?? [{ label: title }])];
  return (
    <section
      className={cn(
        "on-dark relative isolate overflow-hidden bg-kingdom pt-32 pb-16 text-white md:pt-44 md:pb-24",
        className,
      )}
    >
      {image ? (
        <>
          <div className="absolute inset-0 -z-20">
            <MediaImage
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="100vw"
              tag={false}
              style={{ objectPosition: image.position ?? "50% 50%" }}
            />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-kingdom/45" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(26,12,45,.97)_0%,rgba(26,12,45,.88)_38%,rgba(26,12,45,.55)_72%,rgba(26,12,45,.3)_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(55%_75%_at_82%_10%,rgba(212,175,55,.12),transparent_60%)]"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(55%_75%_at_82%_10%,rgba(212,175,55,.16),transparent_60%),radial-gradient(50%_70%_at_0%_100%,rgba(75,29,114,.85),transparent_70%)]"
          />
          <ArchArt className="absolute -right-24 bottom-0 -z-10 hidden h-[115%] w-auto opacity-80 md:block lg:right-[4%]" />
        </>
      )}
      <div className="gilt-edge absolute inset-y-0 right-0 hidden w-[5px] opacity-70 md:block" aria-hidden />

      <div className="container-site">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
            {trail.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 ? <ChevronRight className="size-3.5 text-gold/70" aria-hidden /> : null}
                {c.href && i < trail.length - 1 ? (
                  <Link href={c.href} className="link-underline transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/80">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {label ? <p className="label-gold mt-10 md:mt-14">{label}</p> : null}
        <h1
          className={cn(
            "max-w-4xl font-display text-display-lg text-white",
            label ? "mt-3" : "mt-10 md:mt-14",
          )}
        >
          {title}
        </h1>
        <div className="mt-7 h-px w-16 bg-gold" aria-hidden />
        {intro ? (
          <div className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{intro}</div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** Concentric round-headed arches, drawn in fine gold line. */
function ArchArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 520" aria-hidden className={className} fill="none" stroke="#D4AF37">
      <defs>
        <linearGradient id="arch-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="arch-mask">
          <rect width="420" height="520" fill="url(#arch-fade)" />
        </mask>
        <radialGradient id="arch-light" cx="0.5" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#D4AF37" stopOpacity="0.16" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g mask="url(#arch-mask)">
        <path d="M60 520V210a150 150 0 0 1 300 0v310" fill="url(#arch-light)" stroke="none" />
        <path d="M30 520V210a180 180 0 0 1 360 0v310" strokeOpacity="0.28" />
        <path d="M60 520V210a150 150 0 0 1 300 0v310" strokeOpacity="0.55" strokeWidth="1.4" />
        <path d="M84 520V212a126 126 0 0 1 252 0v308" strokeOpacity="0.2" />
        <line x1="210" y1="60" x2="210" y2="520" strokeOpacity="0.16" />
        <line x1="60" y1="210" x2="360" y2="210" strokeOpacity="0.16" />
      </g>
    </svg>
  );
}

/** Honest notice for functionality scheduled in a later build phase. */
export function PhaseNotice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-royal/15 bg-royal-100/40 p-6 md:p-8" data-placeholder="">
      <div className="absolute inset-y-0 left-0 w-1 bg-royal/60" aria-hidden />
      <p className="text-sm font-semibold text-royal">In development</p>
      <p className="mt-1 font-display text-2xl font-semibold text-kingdom">{title}</p>
      <div className="mt-2 max-w-2xl leading-relaxed text-charcoal/85">{children}</div>
    </div>
  );
}
