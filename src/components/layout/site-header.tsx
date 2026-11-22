"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NavigationMenu } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { mainNav, registerNav, isActivePath } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

/**
 * Sticky header (NFR-12). Transparent over the dark page heroes, then turns
 * solid white once the visitor scrolls. Desktop navigation from 1280px; below
 * that the off-canvas drawer is used (NFR-13).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ease-(--ease-gentle)",
        solid
          ? "bg-white/95 shadow-[0_1px_0_var(--color-hairline)] backdrop-blur-md supports-[backdrop-filter]:bg-white/85"
          : "on-dark bg-gradient-to-b from-kingdom/70 to-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-gold px-4 py-2 font-semibold text-kingdom focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "container-site flex items-center justify-between gap-6 transition-[height] duration-500",
          solid ? "h-16" : "h-20 lg:h-24",
        )}
      >
        <Logo tone={solid ? "dark" : "light"} priority />

        <NavigationMenu.Root className="relative hidden xl:block" aria-label="Main">
          <NavigationMenu.List className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href) ||
                (item.children?.some((c) => isActivePath(pathname, c.href)) ?? false);
              const linkClass = cn(
                "relative inline-flex h-10 items-center gap-1 rounded-sm px-3 text-[0.9375rem] font-medium transition-colors",
                solid ? "text-charcoal hover:text-royal" : "text-white/90 hover:text-white",
                active && (solid ? "text-royal" : "text-white"),
              );
              const underline = (
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-3 bottom-1 h-px origin-left bg-gold transition-transform duration-500 ease-(--ease-gentle)",
                    active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100",
                  )}
                />
              );
              if (item.children) {
                return (
                  <NavigationMenu.Item key={item.href} className="relative">
                    <NavigationMenu.Trigger className={cn(linkClass, "group/nav")}>
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className="size-3.5 transition-transform duration-300 group-data-[state=open]/nav:rotate-180"
                      />
                      {underline}
                    </NavigationMenu.Trigger>
                    <NavigationMenu.Content
                      className={cn(
                        "absolute top-full left-1/2 mt-2 w-80 -translate-x-1/2 overflow-hidden rounded-lg border border-hairline bg-white p-2 pt-3 shadow-lift",
                        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1",
                        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
                      )}
                    >
                      <div className="gilt-rule absolute inset-x-0 top-0" aria-hidden />
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <NavigationMenu.Link asChild active={pathname === child.href}>
                              <Link
                                href={child.href}
                                className="group/sub block rounded-md px-4 py-3 transition-colors hover:bg-royal-100/60 focus-visible:bg-royal-100/60 data-[active]:bg-royal-100/60"
                              >
                                <span className="block font-display text-lg font-semibold text-kingdom">
                                  {child.label}
                                </span>
                                {child.description ? (
                                  <span className="mt-0.5 block text-sm text-stone">{child.description}</span>
                                ) : null}
                              </Link>
                            </NavigationMenu.Link>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenu.Content>
                  </NavigationMenu.Item>
                );
              }
              return (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild active={active}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(linkClass, "group/nav")}
                    >
                      {item.label}
                      {underline}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" size="sm" className="hidden h-10 px-5 sm:inline-flex">
            <Link href={registerNav.href}>{registerNav.label}</Link>
          </Button>
          <MobileNav tone={solid ? "dark" : "light"} />
        </div>
      </div>
    </header>
  );
}
