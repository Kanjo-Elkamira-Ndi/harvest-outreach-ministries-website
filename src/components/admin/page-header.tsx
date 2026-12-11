import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Consistent heading and action row for every admin screen. */
export function AdminPageHeader({
  title,
  description,
  backHref,
  backLabel,
  children,
}: {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {backHref ? (
          <Link
            href={backHref}
            className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-stone hover:text-royal"
          >
            <ArrowLeft className="size-4" aria-hidden /> {backLabel ?? "Back"}
          </Link>
        ) : null}
        <h1 className="font-display text-display-sm text-kingdom">{title}</h1>
        {description ? <p className="mt-1 max-w-2xl text-stone">{description}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  );
}
