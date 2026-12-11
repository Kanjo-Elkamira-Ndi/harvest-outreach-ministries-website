import { Suspense } from "react";
import { connection } from "next/server";
import { requireUser } from "@/server/auth/dal";
import { AdminMobileNav, AdminSidebar } from "@/components/admin/admin-sidebar";
import { UserMenu } from "@/components/admin/user-menu";

/**
 * Authenticated admin chrome. The session read sits inside <Suspense> (Cache
 * Components). Pages below re-check authorization themselves: layouts are not
 * re-rendered on client navigation, so they are never the only guard.
 */
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  // The panel is always request-time: sessions and clocks must never be
  // prerendered into the static shell.
  await connection();
  const user = await requireUser();
  return (
    <div className="flex min-h-dvh bg-muted/60">
      <AdminSidebar role={user.role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-white/90 px-4 backdrop-blur md:px-8">
          <AdminMobileNav role={user.role} />
          <div className="hidden lg:block" />
          <UserMenu name={user.fullName} email={user.email} role={user.role} />
        </header>
        <main id="main" className="flex-1 px-4 py-8 md:px-8 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

function ShellSkeleton() {
  return (
    <div className="flex min-h-dvh bg-muted/60" aria-busy="true" aria-label="Loading administration">
      <div className="hidden w-64 shrink-0 bg-sidebar lg:block" />
      <div className="flex-1">
        <div className="h-16 border-b bg-white" />
        <div className="mx-auto max-w-6xl space-y-4 p-8">
          <div className="h-8 w-48 animate-pulse rounded bg-white" />
          <div className="h-32 animate-pulse rounded-lg bg-white" />
        </div>
      </div>
    </div>
  );
}
