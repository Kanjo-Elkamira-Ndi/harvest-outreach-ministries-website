"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Native checkbox with a label and optional error. Native inputs keep the
 * form usable without JavaScript and give the browser's own hit target.
 */
export const CheckboxField = forwardRef<
  HTMLInputElement,
  Omit<React.ComponentProps<"input">, "type"> & { label: React.ReactNode; error?: string }
>(function CheckboxField({ label, error, className, id, ...props }, ref) {
  const generated = useId();
  const inputId = id ?? generated;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={cn(
            "mt-0.5 size-4 shrink-0 rounded border-input accent-royal",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          )}
          {...props}
        />
        <label htmlFor={inputId} className="text-sm leading-relaxed text-charcoal">
          {label}
        </label>
      </div>
      {error ? (
        <p id={errorId} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
});
