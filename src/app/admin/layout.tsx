import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: { default: "Administration", template: "%s | Administration" },
  robots: { index: false, follow: false },
};

/**
 * Admin root. Deliberately no auth here: /admin/login lives under it.
 * Authentication is enforced by the (panel) layout and, authoritatively, by
 * every page, query and Server Action through src/server/auth/dal.ts.
 */
export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      {children}
      <Toaster position="top-right" richColors closeButton />
    </>
  );
}
