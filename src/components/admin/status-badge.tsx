import { cn } from "@/lib/utils";
import type { BadgeTone } from "@/config/admin-labels";

const TONE_CLASS: Record<BadgeTone, string> = {
  neutral: "border-hairline bg-muted text-stone",
  success: "border-emerald-700/20 bg-emerald-50 text-emerald-800",
  warning: "border-amber-600/25 bg-amber-50 text-amber-800",
  danger: "border-destructive/20 bg-destructive/5 text-destructive",
  info: "border-royal/20 bg-royal-100/70 text-royal",
};

export function StatusBadge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        TONE_CLASS[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
