import { featuredScripture } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { Pending } from "@/components/shared/pending";

export function ScriptureSection() {
  return (
    <section aria-label="Scripture" className="bg-champagne-50 py-24 md:py-32">
      <Reveal className="container-site">
        <figure className="mx-auto max-w-4xl text-center">
          <div className="gilt-rule mx-auto w-24" aria-hidden />
          <blockquote className="mt-10 font-display text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-[1.2] font-medium text-kingdom italic">
            <p>“{featuredScripture.text}”</p>
          </blockquote>
          <figcaption className="mt-8 text-base font-semibold text-gold-deep">
            {featuredScripture.reference} ({featuredScripture.version})
          </figcaption>
          {featuredScripture.isPlaceholder ? (
            <Pending as="p" value="[Featured verse to be confirmed by the church]" className="mt-3 block text-xs text-stone" />
          ) : null}
        </figure>
      </Reveal>
    </section>
  );
}
