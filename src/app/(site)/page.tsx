import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { AnnouncementBanner } from "@/components/home/announcement-banner";
import { FoundersLetter } from "@/components/home/founders-letter";
import { MandateSection } from "@/components/home/mandate-section";
import { FeaturedConference } from "@/components/home/featured-conference";
import { UpcomingEvents } from "@/components/home/upcoming-events";
import { BranchesSummary } from "@/components/home/branches-summary";
import { OutreachSection } from "@/components/home/outreach-section";
import { MediaFeature } from "@/components/home/media-feature";
import { InvitationSection } from "@/components/home/invitation-section";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { seo } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
};

/** Homepage, in the order of the content guide §1 (hero = SRS carousel). */
export default async function HomePage() {
  return (
    <>
      <JsonLd data={await organizationJsonLd()} />
      <Hero />
      <AnnouncementBanner />
      <FoundersLetter />
      <MandateSection />
      <FeaturedConference />
      <UpcomingEvents />
      <BranchesSummary />
      <OutreachSection />
      <MediaFeature />
      <InvitationSection />
    </>
  );
}
