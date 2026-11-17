import { contact, socialLinks } from "@/content/site";
import { getActiveBranches } from "@/server/queries/branches";
import { PageHero, PhaseNotice } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { BranchTimetable } from "@/components/shared/branch-timetable";
import { SocialIcon } from "@/components/shared/social-icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact us",
  description: "Contact Harvest Outreach Ministries in Yaoundé, Cameroon: location, service times, social media and a quick message form.",
  path: "/contact",
});

export default async function ContactPage() {
  const branches = await getActiveBranches();
  return (
    <>
      <PageHero title="Contact us" intro="We would love to hear from you. Reach the church office, visit a branch, or follow the ministry online." />
      <section className="bg-white py-16 md:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-display-sm text-kingdom">Church office</h2>
            <dl className="mt-6 space-y-5">
              {[
                ["Location", contact.address],
                ["Email", contact.email],
                ["Phone", contact.phone],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm font-semibold text-gold-deep">{k}</dt>
                  <dd className="mt-1 text-lg"><Pending value={v} /></dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-12 font-display text-display-sm text-kingdom">Follow us</h2>
            <ul className="mt-5 space-y-3">
              {socialLinks.map((s) => (
                <li key={s.platform}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-royal">
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-royal-100 transition-colors group-hover:bg-royal group-hover:text-white">
                      <SocialIcon platform={s.platform} className="size-[18px]" />
                    </span>
                    <span className="link-underline font-semibold">{s.label}</span>
                    <span className="text-sm text-stone">{s.handle}</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <PhaseNotice title="Quick-contact form — next build phase">
              The contact form (name, email, subject and message, with validation and rate limiting — FR-40 – FR-43) is
              scheduled for Phase 3. Messages will be stored for administrators to review.
            </PhaseNotice>
          </div>
        </div>
      </section>
      <section aria-labelledby="times" className="bg-champagne-50 py-16 md:py-24">
        <div className="container-site">
          <h2 id="times" className="font-display text-display-md text-kingdom">Branches and service times</h2>
          <div className="mt-10"><BranchTimetable branches={branches} /></div>
        </div>
      </section>
    </>
  );
}
