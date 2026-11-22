import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Header/navigation logo: the official emblem (media team, November 2026)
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
      aria-label="Harvest Outreach Ministries International — home"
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
          Harvest Outreach
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6875rem] font-medium tracking-[0.08em] transition-colors",
            light ? "text-champagne/80" : "text-stone",
          )}
        >
          Ministries International
        </span>
      </span>
    </Link>
  );
}

/**
 * The full official lockup (emblem + HARVEST + "From Glory to Glory").
 * Designed for dark grounds; used where it can be shown at ≥ 120px wide.
 */
export function BrandLockup({ className, sizes = "180px" }: { className?: string; sizes?: string }) {
  return (
    <Image
      src={brand.lockup}
      alt="Harvest — From Glory to Glory"
      width={brand.lockupWidth}
      height={brand.lockupHeight}
      sizes={sizes}
      className={cn("h-auto", className)}
    />
  );
}
