import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

/**
 * Buttons (docs/DESIGN_SYSTEM.md → Buttons).
 * Pill-shaped with a soft shadow per SRS §5.1; minimum 44px touch target.
 *   primary   royal purple — default action on light grounds
 *   gold      champagne gold — the single most important action in a view
 *   outline   hairline outline on light grounds
 *   light     outline for dark/photographic grounds
 *   ghost     quiet, for toolbars and admin tables
 *   link      inline text action
 */
const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full",
    "font-sans text-[0.9375rem] font-semibold tracking-[0.005em] select-none",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-(--ease-gentle)",
    "disabled:pointer-events-none disabled:opacity-50 active:translate-y-px",
    "aria-invalid:ring-2 aria-invalid:ring-destructive/30",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "[&_svg[data-icon=trail]]:transition-transform [&_svg[data-icon=trail]]:duration-300 hover:[&_svg[data-icon=trail]]:translate-x-1",
  ],
  {
    variants: {
      variant: {
        primary: "bg-royal text-white shadow-soft hover:bg-royal-700 hover:shadow-lift",
        gold: "bg-gold text-kingdom shadow-soft hover:bg-gold-soft hover:shadow-gold",
        outline: "border border-royal/25 bg-white text-royal hover:border-royal hover:bg-royal-100/60",
        light:
          "border border-white/40 bg-white/5 text-white backdrop-blur-[2px] hover:border-gold hover:bg-white/10 hover:text-white",
        ghost: "text-charcoal hover:bg-muted",
        link: "rounded-none px-0 text-royal underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-6",
        lg: "h-13 px-8 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
