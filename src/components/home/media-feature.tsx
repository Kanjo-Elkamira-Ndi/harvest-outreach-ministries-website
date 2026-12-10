import Link from "next/link";
import { home, mediaPage } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { YouTubeLink } from "@/components/shared/youtube-link";

/** Content guide §1.9 — YouTube feature. */
export function MediaFeature() {
  return (
    <section aria-labelledby="media-title" className="on-dark relative isolate overflow-hidden bg-royal text-white">
      <PlayMark className="absolute top-1/2 -right-24 -z-10 size-[30rem] -translate-y-1/2 opacity-25 md:right-[6%] md:opacity-40" />
      <div className="container-site py-20 md:py-28">
        <Reveal className="max-w-2xl">
          <h2 id="media-title" className="font-display text-display-md text-white">
            {home.media.heading}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">{home.media.body}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="What you can watch">
            {mediaPage.categories.slice(0, 4).map((c) => (
              <li key={c} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-white/80">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <YouTubeLink className="text-white/80" />
            <Link href="/media" className="link-underline font-semibold text-gold">
              More about our media
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** A large play mark drawn in fine gold line. */
function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={className} fill="none" stroke="#D4AF37">
      <circle cx="100" cy="100" r="96" strokeWidth="1" />
      <circle cx="100" cy="100" r="78" strokeWidth="0.6" strokeOpacity="0.6" />
      <path d="M84 66 L140 100 L84 134 Z" strokeWidth="1.4" />
    </svg>
  );
}
