import * as React from "react";
import { cn } from "@/lib/utils";

/** Text input (docs/DESIGN_SYSTEM.md → Forms): 44px, 6px radius, royal focus ring. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-md border border-input bg-white px-3.5 text-base text-charcoal shadow-[inset_0_1px_1px_rgb(34_16_58/0.04)] transition-[border-color,box-shadow] outline-none placeholder:text-stone/70",
        "focus-visible:border-royal focus-visible:ring-3 focus-visible:ring-royal/15",
        "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
        "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/12",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
