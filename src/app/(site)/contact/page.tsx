import { HandHeart } from "lucide-react";
import { about, contact, contactPage, seo, socialLinks } from "@/content/site";
import { congregations, getActiveBranches } from "@/server/queries/branches";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { MediaImage } from "@/components/shared/media-image";
import { BranchTimetable } from "@/components/shared/branch-timetable";
import { SocialIcon } from "@/components/shared/social-icons";
import { YouTubeLink } from "@/components/shared/youtube-link";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "./contact-form";

export const metadata = pageMetadata({ ...seo.contact, path: "/contact" });

/** Contact Us — content guide §9. */
export default async function ContactPage() {
  const branches = congregations(await getActiveBranches());
  return (
    <>
      <PageHero
        title={contactPage.heading}
        crumbs={[{ label: "Contact us" }]}
        intro={contactPage.intro[0]}
        image={{ src: about.branchPhoto.url, alt: about.branchPhoto.alt, position: "50% 55%" }}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[1.5rem] leading-snug text-kingdom">{contactPage.intro[1]}</p>

            <h2 className="mt-12 font-display text-display-sm text-kingdom">Headquarters</h2>
            <dl className="mt-6 space-y-5">
              {[
                ["Country", contact.country],
                ["Address", contact.address],
                ["Email", contact.email],
                ["Telephone", contact.phone],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm font-semibold text-gold-deep">{k}</dt>
                  <dd className="mt-1 text-lg">
                    <Pending value={v} />
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-12 font-display text-display-sm text-kingdom">Follow us</h2>
            <p className="mt-2 text-stone">{contactPage.social}</p>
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
              <li>
                <YouTubeLink variant="outline" className="text-sm text-stone" />
              </li>
            </ul>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden rounded-frame shadow-soft">
                <MediaImage
                  src="/media/services/candlelight-worship.jpg"
                  alt="A congregation worshipping with raised candles"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  style={{ objectPosition: "50% 45%" }}
                />
              </div>
              <figcaption className="mt-3 text-sm text-stone">
                Gather with us for worship, teaching and prayer.
              </figcaption>
            </figure>

            <div className="rounded-lg border bg-white p-6 shadow-soft md:p-8">
              <h2 className="font-display text-display-sm text-kingdom">Send us a message</h2>
              <p className="mt-2 text-stone">
                Tell us how we can help. Our team reviews every message and replies using the contact details
                you provide.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <div className="on-dark rounded-lg bg-kingdom p-8 text-white">
              <HandHeart className="size-8 text-gold" aria-hidden />
              <h2 className="mt-4 font-display text-display-sm text-white">{contactPage.prayer.heading}</h2>
              <p className="mt-3 leading-relaxed text-white/75">{contactPage.prayer.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="times" className="bg-champagne-50 py-16 md:py-24">
        <div className="container-site">
          <h2 id="times" className="font-display text-display-md text-kingdom">
            Branches and service times
          </h2>
          <div className="mt-10">
            <BranchTimetable branches={branches} />
          </div>
        </div>
      </section>
    </>
  );
}
