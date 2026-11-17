import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BibleIntro } from "@/components/loader/bible-intro";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <BibleIntro />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
