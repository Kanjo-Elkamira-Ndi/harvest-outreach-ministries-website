import Link from "next/link";
import { about, home } from "@/content/site";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal, Reveal } from "@/components/motion/reveal";

/** Content guide §1.10 — closing invitation. */
export function InvitationSection() {
  return (
    <section aria-labelledby="invitation-title" className="bg-white py-24 md:py-32">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <figure className="lg:col-span-5">
          <ImageReveal from="left" className="relative aspect-[4/5] rounded-frame shadow-lift">
            <div className="relative h-full w-full">
              <MediaImage
                src={about.branchPhoto.url}
                alt={about.branchPhoto.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                style={{ objectPosition: "50% 55%" }}
              />
            </div>
          </ImageReveal>
          <figcaption className="mt-3 text-sm text-stone">{about.branchPhoto.caption}</figcaption>
        </figure>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div className="gilt-rule w-24" aria-hidden />
          <h2 id="invitation-title" className="mt-10 font-display text-display-lg text-kingdom">
            {home.invitation.heading}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">{home.invitation.body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/branches">Plan your visit</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
