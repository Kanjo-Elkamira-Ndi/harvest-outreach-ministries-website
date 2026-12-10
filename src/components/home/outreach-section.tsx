import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { home } from "@/content/site";
import { MediaImage } from "@/components/shared/media-image";
import { Reveal } from "@/components/motion/reveal";

/**
 * Content guide §1.7 (charity) and §1.8 (testimony), paired: both are ways
 * the ministry's faith is seen in people's lives.
 */
export function OutreachSection() {
  const panels = [
    {
      ...home.charity,
      href: "/charity",
      label: "Charity",
      extra: home.charity.note,
      image: "/media/services/candlelight-service-1.jpg",
    },
    {
      ...home.testimony,
      href: "/testimonies",
      label: "Testimonies",
      extra: null,
      image: "/media/services/candlelight-service-2.jpg",
    },
  ];
  return (
    <section aria-label="Charity and testimonies" className="on-dark relative isolate overflow-hidden bg-kingdom text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_0%_0%,rgba(75,29,114,.9),transparent_70%),radial-gradient(45%_70%_at_100%_100%,rgba(212,175,55,.12),transparent_70%)]"
      />
      <div className="container-site grid md:grid-cols-2">
        {panels.map((p, i) => (
          <Reveal
            key={p.href}
            delay={i * 0.1}
            className={
              i === 0
                ? "relative isolate overflow-hidden border-b border-white/10 py-20 md:border-r md:border-b-0 md:py-28 md:pr-14"
                : "relative isolate overflow-hidden py-20 md:py-28 md:pl-14"
            }
          >
            <div className="absolute inset-0 -z-20">
              <MediaImage
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                tag={false}
                className="opacity-45"
                style={{ objectPosition: "50% 50%" }}
              />
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 bg-kingdom/75" />
            <p className="label-gold">{p.label}</p>
            <h2 className="mt-4 font-display text-display-md text-white">{p.heading}</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">{p.body}</p>
            {p.extra ? <p className="mt-4 max-w-md leading-relaxed text-white/60">{p.extra}</p> : null}
            <Link href={p.href} className="group mt-8 inline-flex items-center gap-2 font-semibold text-gold">
              <span className="link-underline">{p.cta}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
