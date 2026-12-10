import Link from "next/link";
import { home, leadership } from "@/content/site";
import { Button } from "@/components/ui/button";
import { MediaImage } from "@/components/shared/media-image";
import { ImageReveal, Reveal } from "@/components/motion/reveal";

/** Content guide §1.2 — "A message from our Founders", set as a letter. */
export function FoundersLetter() {
  const { letter } = home;
  return (
    <section aria-labelledby="letter-title" className="overflow-hidden bg-champagne-50 py-24 md:py-32">
      <div className="container-site grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <figure className="relative lg:sticky lg:top-28 lg:col-span-5">
          <ImageReveal from="bottom" className="relative rounded-frame shadow-lift">
            <MediaImage
              src={leadership.portrait.url}
              alt={leadership.portrait.alt}
              width={leadership.portrait.width}
              height={leadership.portrait.height}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="h-auto w-full"
            />
          </ImageReveal>
          <div className="gilt-edge absolute top-8 -right-[5px] bottom-16 w-[5px]" aria-hidden />
          <figcaption className="mt-4 text-sm text-stone">
            {leadership.founder.title} {leadership.founder.name} and {leadership.ethel.title}{" "}
            {leadership.ethel.name}
          </figcaption>
        </figure>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <h2 id="letter-title" className="font-display text-display-md text-kingdom">
            {letter.label}
          </h2>
          <div className="mt-8 max-w-[36rem] space-y-5 text-[1.0625rem] leading-[1.8] text-charcoal/90">
            <p className="font-display text-2xl text-kingdom italic">{letter.salutation}</p>
            {letter.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 border-t border-kingdom/15 pt-8">
            <p className="font-display text-xl text-kingdom italic">{letter.closing}</p>
            <ul className="mt-5 grid gap-6 sm:grid-cols-2">
              {letter.signatures.map((s) => (
                <li key={s.name}>
                  <span className="block font-display text-2xl leading-tight font-semibold text-kingdom">{s.name}</span>
                  <span className="mt-1 block text-sm text-stone">{s.role}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="primary">
              <Link href="/about">Our story and leadership</Link>
            </Button>
            <Button asChild variant="outline" className="bg-transparent">
              <Link href="/branches">Find a branch</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
