import { PlaySquare } from "lucide-react";
import { leadership, mediaPage, seo, youtube } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { MediaImage } from "@/components/shared/media-image";
import { YouTubeLink } from "@/components/shared/youtube-link";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.media, path: "/media" });

/** Media and YouTube — content guide §8. */
export default function MediaPage() {
  return (
    <>
      <PageHero
        title={mediaPage.heading}
        crumbs={[{ label: "Media" }]}
        intro={mediaPage.intro}
        image={{
          src: "/media/founders/apostle-preaching.jpg",
          alt: leadership.founder.imageAlt,
          position: "64% 30%",
        }}
      >
        <div className="mt-10">
          <YouTubeLink label={mediaPage.channel.cta} className="text-white/80" />
        </div>
      </PageHero>

      <section aria-labelledby="channel" className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="channel" className="font-display text-display-md text-kingdom">
              {mediaPage.channel.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{mediaPage.channel.body}</p>
            <h3 className="mt-10 text-sm font-semibold text-gold-deep">What you will find</h3>
            <Stagger as="ul" className="mt-3 divide-y divide-hairline border-y border-hairline">
              {mediaPage.categories.map((c) => (
                <StaggerItem as="li" key={c} className="py-3 text-charcoal">
                  {c}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-display-sm text-kingdom">{mediaPage.featured.heading}</h2>
            <div className="on-dark relative isolate mt-6 grid aspect-video place-items-center overflow-hidden rounded-lg bg-kingdom px-6 text-center text-white">
              <div className="absolute inset-0 -z-20">
                <MediaImage
                  src="/media/services/candlelight-worship.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  tag={false}
                  className="opacity-45"
                  style={{ objectPosition: "50% 45%" }}
                />
              </div>
              <div aria-hidden className="absolute inset-0 -z-10 bg-kingdom/65" />
              <div className="relative">
                <PlaySquare className="mx-auto size-12 text-gold" aria-hidden />
                <p className="mt-4 max-w-sm text-white/75">{mediaPage.featured.empty}</p>
                {!youtube.url ? (
                  <p className="mt-2 text-sm text-white/50">Videos can be embedded once the official channel is linked.</p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="stills" className="bg-champagne-50 py-16 md:py-20">
        <div className="container-site">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="stills" className="font-display text-display-sm text-kingdom">
              Stills from our services
            </h2>
            <p className="max-w-md text-sm text-stone">Photography from the life and worship of the ministry.</p>
          </div>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: "/media/church/hand-of-god-damas.jpg",
                alt: "The Hand of God – Land of Grace and Mercy branch building in Damas",
                position: "50% 55%",
              },
              {
                src: "/media/founders/school of ministry.jpg",
                alt: "A School of Ministry session in progress",
                position: "50% 40%",
              },
              {
                src: "/media/founders/choir ministrationj.jpg",
                alt: "The choir ministering during a service",
                position: "50% 45%",
              },
              {
                src: "/media/founders/christian gathering Acacia.jpg",
                alt: "A congregation gathered for worship at the Acacia branch",
                position: "50% 45%",
              },
              {
                src: "/media/founders/christain gathering at Damas.jpg",
                alt: "A congregation gathered for worship at the Damas branch",
                position: "50% 45%",
              },
              {
                src: "/media/founders/gathering acacia.jpg",
                alt: "A church gathering in Acacia",
                position: "50% 45%",
              },
            ].map((img) => (
              <StaggerItem key={img.src} className="overflow-hidden rounded-frame shadow-soft">
                <div className="relative aspect-[4/3]">
                  <MediaImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 640px) 30vw, 100vw"
                    style={{ objectPosition: img.position }}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
