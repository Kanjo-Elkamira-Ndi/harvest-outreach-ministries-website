import { PlaySquare } from "lucide-react";
import { mediaPage, seo, youtube } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { YouTubeLink } from "@/components/shared/youtube-link";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...seo.media, path: "/media" });

/** Media and YouTube — content guide §8. */
export default function MediaPage() {
  return (
    <>
      <PageHero title={mediaPage.heading} crumbs={[{ label: "Media" }]} intro={mediaPage.intro}>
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
            <div className="on-dark mt-6 grid aspect-video place-items-center rounded-lg bg-kingdom px-6 text-center text-white">
              <div>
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
    </>
  );
}
