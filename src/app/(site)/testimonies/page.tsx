import { Quote } from "lucide-react";
import { seo, testimoniesPage } from "@/content/site";
import { PageHero, PhaseNotice } from "@/components/shared/page-hero";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.testimonies, path: "/testimonies" });

/**
 * Testimonies — content guide §7. Only approved, consented testimonies may be
 * published; sample or fictional stories must never be shown as real.
 */
export default function TestimoniesPage() {
  return (
    <>
      <PageHero
        title={testimoniesPage.heading}
        crumbs={[{ label: "Testimonies" }]}
        intro={testimoniesPage.intro[0]}
        image={{
          src: "/media/services/candlelight-service-2.jpg",
          alt: "A congregation gathered for an evening service",
          position: "50% 55%",
        }}
      />

      <section aria-labelledby="community" className="bg-white py-20 md:py-28">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <p className="font-display text-[1.625rem] leading-snug text-kingdom italic md:text-[1.875rem]">
              {testimoniesPage.intro[1]}
            </p>
          </Reveal>
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="community" className="font-display text-display-sm text-kingdom">
                {testimoniesPage.community.heading}
              </h2>
              <p className="mt-4 leading-relaxed text-charcoal/85">{testimoniesPage.community.body}</p>
              <figure className="mt-8">
                <ImageReveal from="left" className="relative aspect-[4/3] rounded-frame shadow-soft">
                  <div className="relative h-full w-full">
                    <MediaImage
                      src="/media/services/candlelight-worship.jpg"
                      alt="A congregation worshipping with raised candles"
                      fill
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      style={{ objectPosition: "50% 45%" }}
                    />
                  </div>
                </ImageReveal>
                <figcaption className="mt-3 text-sm text-stone">
                  A family of faith, sharing what God has done.
                </figcaption>
              </figure>
            </div>
            <div className="grid place-items-center rounded-lg border border-dashed border-kingdom/20 bg-champagne-50 px-6 py-16 text-center lg:col-span-6 lg:col-start-7">
              <Quote className="size-8 text-gold-deep" aria-hidden />
              <p className="mt-4 max-w-sm text-stone">{testimoniesPage.community.empty}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="share" className="bg-champagne py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="share" className="font-display text-display-md text-kingdom">
              {testimoniesPage.share.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{testimoniesPage.share.body}</p>
            <h3 className="mt-10 text-sm font-semibold text-gold-deep">{testimoniesPage.privacy.heading}</h3>
            <p className="mt-2 leading-relaxed text-charcoal/80">{testimoniesPage.privacy.body}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <PhaseNotice title="Testimony submission form">
              <p>
                The secure form is scheduled with the other public forms in Phase 3. It will ask for your name (with an
                anonymous option), a private email or phone number, a title and your testimony, an optional photo or
                video link, and separate permissions for contacting you and for publishing your story, name or image.
              </p>
              <p className="mt-3">Until then, you can share your testimony through the contact page.</p>
            </PhaseNotice>
          </div>
        </div>
      </section>
    </>
  );
}
