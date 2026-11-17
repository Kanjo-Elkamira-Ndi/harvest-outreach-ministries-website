import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** h2 + optional intro + optional trailing link. Alignment varies by section. */
export function SectionHeading({
  id,
  title,
  intro,
  action,
  align = "split",
  tone = "dark",
  className,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  action?: { href: string; label: string };
  align?: "split" | "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "split" && "md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <h2
          id={id}
          className={cn("font-display text-display-md", tone === "light" ? "text-white" : "text-kingdom")}
        >
          {title}
        </h2>
        {intro ? (
          <div className={cn("mt-4 text-lg leading-relaxed", tone === "light" ? "text-white/75" : "text-stone")}>
            {intro}
          </div>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className={cn(
            "group inline-flex shrink-0 items-center gap-2 self-start font-semibold md:self-auto",
            tone === "light" ? "text-gold" : "text-royal",
          )}
        >
          <span className="link-underline">{action.label}</span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
