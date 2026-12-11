import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Numbered pagination built from plain links (works without JavaScript). */
export function Pagination({
  page,
  pageCount,
  hrefForPage,
}: {
  page: number;
  pageCount: number;
  hrefForPage: (page: number) => string;
}) {
  if (pageCount <= 1) return null;
  const pages = pageWindow(page, pageCount);
  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-stone">
        Page {page} of {pageCount}
      </p>
      <ul className="flex items-center gap-1">
        <li>
          {page > 1 ? (
            <Link
              href={hrefForPage(page - 1)}
              aria-label="Previous page"
              className="inline-flex size-9 items-center justify-center rounded-md border bg-white text-charcoal hover:bg-muted"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </Link>
          ) : null}
        </li>
        {pages.map((value, index) =>
          value === "…" ? (
            <li key={`gap-${index}`} className="px-1 text-stone" aria-hidden>
              …
            </li>
          ) : (
            <li key={value}>
              <Link
                href={hrefForPage(value)}
                aria-current={value === page ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-sm font-medium",
                  value === page
                    ? "border-royal bg-royal text-white"
                    : "bg-white text-charcoal hover:bg-muted",
                )}
              >
                {value}
              </Link>
            </li>
          ),
        )}
        <li>
          {page < pageCount ? (
            <Link
              href={hrefForPage(page + 1)}
              aria-label="Next page"
              className="inline-flex size-9 items-center justify-center rounded-md border bg-white text-charcoal hover:bg-muted"
            >
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          ) : null}
        </li>
      </ul>
    </nav>
  );
}

function pageWindow(page: number, count: number): (number | "…")[] {
  const values = new Set<number>([1, count, page - 1, page, page + 1]);
  const sorted = [...values].filter((n) => n >= 1 && n <= count).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const value = sorted[i];
    if (i > 0 && value - sorted[i - 1] > 1) out.push("…");
    out.push(value);
  }
  return out;
}
