import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * GET filter bar. Native form controls mean filters work without JavaScript
 * and every filtered view has a shareable URL.
 */
export function FilterBar({
  action,
  resetHref,
  children,
}: {
  action: string;
  resetHref: string;
  children: React.ReactNode;
}) {
  return (
    <form
      method="get"
      action={action}
      className="mb-6 flex flex-wrap items-end gap-3 rounded-lg border bg-white p-4"
      role="search"
    >
      {children}
      <Button type="submit" size="sm" variant="outline">
        <Search aria-hidden /> Filter
      </Button>
      <Button asChild size="sm" variant="ghost">
        <Link href={resetHref}>Reset</Link>
      </Button>
    </form>
  );
}

/** A labelled filter control, sized for the filter bar. */
export function FilterField({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="mb-1 block font-medium text-charcoal">{label}</span>
      {children}
    </label>
  );
}
