"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Menu } from "lucide-react";
import type { Role } from "@/generated/prisma/enums";
import { adminModules } from "@/config/admin-navigation";
import { hasRole } from "@/lib/roles";
import { brand } from "@/content/site";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { adminIcons } from "./admin-icons";

/**
 * Sidebar shows only the modules the user's role may open. This is purely a
 * convenience: every module page and action re-checks the role on the server.
 */
function visibleItems(role: Role) {
  return [
    { slug: "", label: "Dashboard", icon: "LayoutDashboard" as const },
    ...adminModules.filter((m) => hasRole(role, m.roles)),
  ];
}

function NavList({ role, onNavigate }: { role: Role; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-1">
      {visibleItems(role).map((item) => {
        const href = item.slug ? `/admin/${item.slug}` : "/admin";
        const active = item.slug ? pathname.startsWith(href) : pathname === "/admin";
        const Icon = adminIcons[item.icon];
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-white"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-white",
              )}
            >
              <Icon className={cn("size-4", active ? "text-gold" : "text-sidebar-foreground/60")} aria-hidden />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3 px-3">
      <Image src={brand.emblem} alt="" width={40} height={40} className="size-10 shrink-0" />
      <div>
        <div className="font-display text-xl leading-tight font-semibold text-white">Harvest Outreach</div>
        <div className="text-xs text-sidebar-foreground/60">Website administration</div>
      </div>
    </div>
  );
}

export function AdminSidebar({ role }: { role: Role }) {
  return (
    <aside className="on-dark sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-sidebar p-4 lg:flex">
      <div className="gilt-edge absolute inset-y-0 right-0 w-[3px] opacity-60" aria-hidden />
      <Brand />
      <nav aria-label="Administration" className="mt-8 flex-1">
        <NavList role={role} />
      </nav>
      <Link
        href="/"
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/70 hover:text-white"
      >
        <ExternalLink className="size-4" aria-hidden /> View website
      </Link>
    </aside>
  );
}

export function AdminMobileNav({ role }: { role: Role }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md hover:bg-muted lg:hidden"
          aria-label="Open admin menu"
        >
          <Menu className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="on-dark w-72 border-0 bg-sidebar p-4 text-white">
        <SheetTitle className="sr-only">Admin menu</SheetTitle>
        <div className="pt-2">
          <Brand />
        </div>
        <nav aria-label="Administration" className="mt-8">
          <NavList role={role} onNavigate={() => setOpen(false)} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
