"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { m } from "motion/react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { mainNav, registerNav, isActivePath } from "@/config/navigation";
import { socialLinks } from "@/content/site";
import { SocialIcon } from "@/components/shared/social-icons";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Off-canvas drawer for phones and tablets (NFR-13). Focus-trapped by Radix Dialog. */
export function MobileNav({ tone }: { tone: "dark" | "light" }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  const reveal = (i: number) => ({
    initial: { opacity: 0, x: 24 },
    animate: open ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 },
    transition: { duration: 0.45, delay: open ? 0.06 + i * 0.035 : 0, ease: EASE },
  });

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-full transition-colors xl:hidden",
            tone === "light" ? "text-white hover:bg-white/10" : "text-kingdom hover:bg-muted",
          )}
          aria-label="Open menu"
        >
          <Menu className="size-6" strokeWidth={1.6} />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="on-dark w-full gap-0 border-l-0 bg-kingdom p-0 text-white sm:max-w-md [&>button:last-child]:top-5 [&>button:last-child]:right-4 [&>button:last-child]:size-11 [&>button:last-child]:text-white [&>button:last-child]:hover:bg-white/10"
      >
        <div className="gilt-edge absolute inset-y-0 left-0 w-[3px]" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_40%_at_100%_0%,rgba(212,175,55,.14),transparent_70%)]"
        />
        <SheetTitle className="sr-only">Site menu</SheetTitle>
        <SheetDescription className="sr-only">Navigate to a section of the website</SheetDescription>

        <div className="relative flex h-20 shrink-0 items-center px-7" onClick={close}>
          <Logo tone="light" />
        </div>

        <nav aria-label="Mobile" className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-7 pt-6 pb-10">
          <ul className="border-t border-white/10">
            {mainNav.map((item, i) => {
              if (item.children) {
                return (
                  <m.li key={item.label} {...reveal(i)} className="border-b border-white/10 py-3">
                    <span className="block py-1 text-xs font-semibold text-gold">{item.label}</span>
                    <ul className="mt-1">
                      {item.children.map((child) => {
                        const active = pathname === child.href;
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={close}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "flex items-center justify-between py-1.5 font-display text-[1.5rem] leading-tight font-medium transition-colors",
                                active ? "text-gold" : "text-white/90 hover:text-white",
                              )}
                            >
                              {child.label}
                              {active ? <span className="h-px w-6 bg-gold" aria-hidden /> : null}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </m.li>
                );
              }
              const active = isActivePath(pathname, item.href);
              return (
                <m.li key={item.label} {...reveal(i)} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3 font-display text-[1.5rem] leading-tight font-medium transition-colors",
                      active ? "text-gold" : "text-white/90 hover:text-white",
                    )}
                  >
                    {item.label}
                    {active ? <span className="h-px w-6 bg-gold" aria-hidden /> : null}
                  </Link>
                </m.li>
              );
            })}
          </ul>

          <m.div {...reveal(mainNav.length)} className="mt-8">
            <Button asChild variant="gold" size="lg" className="w-full">
              <Link href={registerNav.href} onClick={close}>
                Register for an event
              </Link>
            </Button>
          </m.div>

          <div className="mt-auto flex items-center justify-between gap-4 pt-10">
            <p className="text-sm text-white/60">Follow the ministry</p>
            <ul className="flex gap-2">
              {socialLinks.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-gold hover:text-gold"
                    aria-label={`${s.label} (opens in a new tab)`}
                  >
                    <SocialIcon platform={s.platform} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
