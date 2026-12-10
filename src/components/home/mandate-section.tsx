import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { home } from "@/content/site";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

/** Content guide §1.3 (Our mandate) and §1.4 (Discover our ministry). */
export function MandateSection() {
  const { mandate, discover } = home;
  return (
    <section aria-labelledby="mandate-title" className="bg-white py-24 md:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h2 id="mandate-title" className="font-display text-display-md text-kingdom">
            {mandate.heading}
          </h2>
          <p className="mt-6 font-display text-[1.625rem] leading-snug text-royal md:text-[1.875rem]">
            {mandate.statement}
          </p>
        </Reveal>

        <Stagger as="ul" className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {mandate.points.map((point) => (
            <StaggerItem as="li" key={point} className="flex gap-4 border-t border-hairline py-6">
              <span className="mt-2 size-2 shrink-0 rotate-45 bg-gold" aria-hidden />
              <span className="leading-relaxed text-charcoal">{point}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* §1.4 Discover our ministry */}
      <div className="container-site mt-20">
        <Link
          href="/about"
          className="on-dark group relative grid overflow-hidden rounded-lg bg-kingdom p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:p-12"
        >
          <div className="gilt-edge absolute inset-y-0 left-0 w-[4px]" aria-hidden />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(212,175,55,.16),transparent_60%)]"
          />
          <div className="relative">
            <h3 className="font-display text-display-sm text-white">{discover.heading}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-white/75">{discover.body}</p>
          </div>
          <span className="relative mt-6 inline-flex items-center gap-2 font-semibold text-gold md:mt-0">
            <span className="link-underline">{discover.cta}</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </span>
        </Link>
      </div>
    </section>
  );
}
