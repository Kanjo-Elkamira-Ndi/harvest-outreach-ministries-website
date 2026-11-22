"use client";

import Link from "next/link";
import { ChevronDown, KeyRound, LogOut } from "lucide-react";
import type { Role } from "@/generated/prisma/enums";
import { logout } from "@/server/actions/auth";
import { ROLE_LABEL } from "@/lib/roles";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function UserMenu({ name, email, role }: { name: string; email: string; role: Role }) {
  return (
    <>
      {/* Sign-out is a real form so it works even before hydration. */}
      <form id="admin-logout" action={logout} className="hidden" />
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-3 rounded-full py-1 pr-2 pl-1 transition-colors hover:bg-muted data-[state=open]:bg-muted">
          <span
            className="inline-flex size-9 items-center justify-center rounded-full bg-royal font-semibold text-white"
            aria-hidden
          >
            {initials(name)}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm leading-tight font-semibold text-kingdom">{name}</span>
            <span className="block text-xs text-stone">{ROLE_LABEL[role]}</span>
          </span>
          <ChevronDown className="size-4 text-stone" aria-hidden />
          <span className="sr-only">Open account menu</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel className="font-normal">
            <span className="block font-semibold text-kingdom">{name}</span>
            <span className="block truncate text-xs text-stone">{email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/admin/account">
              <KeyRound aria-hidden /> Account & password
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <button type="submit" form="admin-logout" className="w-full">
              <LogOut aria-hidden /> Sign out
            </button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
