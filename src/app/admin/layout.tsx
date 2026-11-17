import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminMobileNav, AdminSidebar } from "@/components/admin/admin-sidebar";

export const metadata: Metadata = {
  title: { default: "Administration", template: "%s | Administration" },
  robots: { index: false, follow: false },
};

/**
 * PHASE 1 SHELL. Authentication lands in Phase 2; until then the admin area is
 * served in development only and shows no personal data.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="flex min-h-dvh bg-muted/60">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-white/90 px-4 backdrop-blur md:px-8">
          <AdminMobileNav />
          <p className="text-sm text-stone">
            <span className="font-semibold text-kingdom">Development preview.</span> Sign-in and role checks arrive in Phase 2.
          </p>
        </header>
        <main id="main" className="flex-1 px-4 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
