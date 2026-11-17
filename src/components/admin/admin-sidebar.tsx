"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ExternalLink } from "lucide-react";
import { adminModules } from "@/config/admin-navigation";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { adminIcons } from "./admin-icons";

const items = [{ slug: "", label: "Dashboard", icon: "LayoutDashboard" as const }, ...adminModules];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-1">
      {items.map((item) => {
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
                active ? "bg-sidebar-accent text-white" : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-white",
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
    <div className="px-3">
      <div className="font-display text-xl font-semibold text-white">Harvest Outreach</div>
      <div className="text-xs text-sidebar-foreground/60">Website administration</div>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside className="on-dark sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-sidebar p-4 lg:flex">
      <Brand />
      <nav aria-label="Administration" className="mt-8 flex-1">
        <NavList />
      </nav>
      <Link href="/" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/70 hover:text-white">
        <ExternalLink className="size-4" aria-hidden /> View website
      </Link>
    </aside>
  );
}

export function AdminMobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button type="button" className="inline-flex size-10 items-center justify-center rounded-md hover:bg-muted lg:hidden" aria-label="Open admin menu">
          <Menu className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="on-dark w-72 border-0 bg-sidebar p-4 text-white">
        <SheetTitle className="sr-only">Admin menu</SheetTitle>
        <div className="pt-2"><Brand /></div>
        <nav aria-label="Administration" className="mt-8">
          <NavList onNavigate={() => setOpen(false)} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
