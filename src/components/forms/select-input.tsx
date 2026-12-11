"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/** Native select styled like <Input>. Used where a form posts without JS. */
export const SelectInput = forwardRef<HTMLSelectElement, React.ComponentProps<"select">>(
  function SelectInput({ className, children, ...props }, ref) {
    return (
      <select
        ref={ref}
        className={cn(
          "h-11 w-full min-w-0 appearance-none rounded-md border border-input bg-white px-3.5 pr-10 text-base text-charcoal shadow-[inset_0_1px_1px_rgb(34_16_58/0.04)] transition-[border-color,box-shadow] outline-none",
          "focus-visible:border-royal focus-visible:ring-3 focus-visible:ring-royal/15",
          "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
          "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/12",
          "bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236b6474%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    );
  },
);
