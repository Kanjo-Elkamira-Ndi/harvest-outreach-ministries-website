import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { AnnouncementBanner } from "@/components/home/announcement-banner";
import { WelcomeSection } from "@/components/home/welcome-section";
import { FeaturedConference } from "@/components/home/featured-conference";
import { UpcomingEvents } from "@/components/home/upcoming-events";
import { SchoolOfMinistryFeature } from "@/components/home/school-of-ministry-feature";
import { BranchesSummary } from "@/components/home/branches-summary";
import { HarvestTribeGlobalFeature } from "@/components/home/harvest-tribe-global-feature";
import { ScriptureSection } from "@/components/home/scripture-section";
import { ConnectSection } from "@/components/home/connect-section";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Homepage structure follows SRS §5.3 with the additions noted in docs/IMPLEMENTATION_PLAN.md. */
export default async function HomePage() {
  return (
    <>
      <JsonLd data={await organizationJsonLd()} />
      <Hero />
      <AnnouncementBanner />
      <WelcomeSection />
      <FeaturedConference />
      <UpcomingEvents />
      <SchoolOfMinistryFeature />
      <BranchesSummary />
      <HarvestTribeGlobalFeature />
      <ScriptureSection />
      <ConnectSection />
    </>
  );
}
