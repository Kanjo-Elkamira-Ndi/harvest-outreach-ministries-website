import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Header/navigation logo: the official emblem (media team, December 2026)
 * beside the typeset ministry name. The full lockup's lettering is illegible
 * at nav size, so small placements use the emblem only — see BrandLockup.
 */
export function Logo({
  tone = "dark",
  className,
  priority = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  /** Preload when the logo is above the fold on first paint (site header). */
  priority?: boolean;
}) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3 rounded-sm", className)}
      aria-label="Harvest Tribe Global — home"
    >
      <Image
        src={brand.emblem}
        alt=""
        width={48}
        height={48}
        preload={priority}
        className="size-11 shrink-0 transition-transform duration-500 ease-(--ease-gentle) group-hover:scale-105 group-hover:-rotate-3 md:size-12"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.3rem] font-semibold tracking-[-0.005em] transition-colors",
            light ? "text-white" : "text-kingdom",
          )}
        >
          Harvest Tribe
        </span>
        <span
          className={cn(
            "mt-1 text-[0.75rem] font-semibold tracking-[0.28em] transition-colors",
            light ? "text-champagne/80" : "text-stone",
          )}
        >
          Global
        </span>
      </span>
    </Link>
  );
}

/**
 * The full official lockup (emblem + HARVEST OUTREACH MINISTRIES
 * INTERNATIONAL). Designed for dark grounds; used where it can be shown at
 * ≥ 180px wide.
 */
export function BrandLockup({ className, sizes = "240px" }: { className?: string; sizes?: string }) {
  return (
    <Image
      src={brand.lockup}
      alt="Harvest Outreach Ministries International"
      width={brand.lockupWidth}
      height={brand.lockupHeight}
      sizes={sizes}
      className={cn("h-auto", className)}
    />
  );
}
