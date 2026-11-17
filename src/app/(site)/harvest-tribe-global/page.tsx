import { founders, harvestTribeGlobal, socialLinks } from "@/content/site";
import { PageHero, PhaseNotice } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Harvest Tribe Global",
  description: "Harvest Tribe Global is coming soon — the church's upcoming branch in the USA.",
  path: "/harvest-tribe-global",
});

export default function HarvestTribeGlobalPage() {
  return (
    <>
      <PageHero
        label="Coming soon"
        title={harvestTribeGlobal.name}
        intro={harvestTribeGlobal.summary}
        crumbs={[{ label: "Our branches", href: "/branches" }, { label: harvestTribeGlobal.name }]}
      />
      <section className="bg-white py-16 md:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-display-md text-kingdom">A growing global family</h2>
            <Pending as="p" value={harvestTribeGlobal.description} className="prose-ministry mt-6 block" />
            <dl className="mt-10 grid gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-gold-deep">Founders based in</dt>
                <dd className="mt-1 text-lg">{founders.basedIn}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-gold-deep">Expected launch</dt>
                <dd className="mt-1 text-lg"><Pending value={harvestTribeGlobal.expectedLaunch} /></dd>
              </div>
            </dl>
          </div>
          <div id="notify" className="scroll-mt-28 lg:col-span-5 lg:col-start-8">
            <PhaseNotice title="Launch updates sign-up — next build phase">
              The notify-me form (email or WhatsApp, FR-64) is scheduled for Phase 3. Until then, follow the ministry on{" "}
              {socialLinks.map((s, i) => (
                <span key={s.platform}>
                  {i > 0 ? " or " : ""}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-royal underline underline-offset-4">{s.label}</a>
                </span>
              ))}{" "}
              for announcements.
            </PhaseNotice>
          </div>
        </div>
      </section>
    </>
  );
}
