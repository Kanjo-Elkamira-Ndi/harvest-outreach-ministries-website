import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Interim wordmark until the official logo is supplied (CONTENT_REQUIREMENTS).
 * The monogram echoes the round-headed arch used across the site.
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3 rounded-sm", className)}
      aria-label="Harvest Outreach Ministries International — home"
    >
      <svg
        viewBox="0 0 36 44"
        aria-hidden
        className={cn("h-10 w-auto shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5")}
      >
        <path
          d="M2 43V18a16 16 0 0 1 32 0v25"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.5"
        />
        <path d="M6 43V18.5a12 12 0 0 1 24 0V43" fill={light ? "rgba(255,255,255,.06)" : "#4B1D72"} />
        <text
          x="18"
          y="35"
          textAnchor="middle"
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="20"
          fontWeight="600"
          fill={light ? "#F7E7CE" : "#F7E7CE"}
        >
          H
        </text>
      </svg>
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
