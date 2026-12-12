import Link from "next/link";
import { cacheLife } from "next/cache";
import { footerNav } from "@/config/navigation";
import { featuredScripture, footer, site, socialLinks, youtube } from "@/content/site";
import { SocialIcon } from "@/components/shared/social-icons";
import { Pending } from "@/components/shared/pending";
import { BrandLockup } from "./logo";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** Global footer — content guide §10. */
export async function SiteFooter() {
  const year = await currentYear();
  const connect = [
    ...socialLinks.map((s) => ({ platform: s.platform, label: s.label, href: s.href as string })),
    ...(youtube.url ? [{ platform: "youtube" as const, label: "YouTube", href: youtube.url }] : []),
  ];
  return (
    <footer className="on-dark relative bg-kingdom-900 text-white/80">
      <div className="gilt-rule" aria-hidden />

      {/* Scripture (guide §10) */}
      <div className="border-b border-white/10">
        <figure className="container-site py-12 text-center md:py-14">
          <blockquote className="mx-auto max-w-3xl font-display text-xl leading-relaxed text-champagne/90 italic md:text-2xl">
            <p>“{featuredScripture.text}”</p>
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-gold">
            {featuredScripture.reference} ({featuredScripture.version})
          </figcaption>
        </figure>
      </div>

      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12 md:py-20">
        <div className="col-span-2 md:col-span-4">
          <Link href="/" className="inline-block rounded-sm" aria-label={`${site.name} — home`}>
            <BrandLockup className="w-52 md:w-60" sizes="(min-width: 768px) 240px, 208px" />
          </Link>
          <p className="mt-6 font-display text-2xl leading-tight font-semibold text-white">{site.name}</p>
          <p className="mt-2 font-display text-lg text-champagne/80 italic">{footer.tagline}</p>
          <p className="mt-4 max-w-sm leading-relaxed text-white/65">{footer.body}</p>
        </div>

        <nav className="md:col-span-2 md:col-start-6" aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="font-sans text-sm font-semibold text-gold">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {footerNav.explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="md:col-span-3" aria-labelledby="footer-branches">
          <h2 id="footer-branches" className="font-sans text-sm font-semibold text-gold">
            Our branches
          </h2>
          <ul className="mt-4 space-y-2.5">
            {footer.branches.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="link-underline text-white/80 hover:text-white">
                  {b.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 text-sm text-white/55">Headquarters: {site.headquarters}</li>
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-2">
          <h2 className="font-sans text-sm font-semibold text-gold">Connect</h2>
          <ul className="mt-4 space-y-3" aria-label="Social media">
            {connect.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-white/80 hover:text-white"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/5 transition-colors group-hover:bg-gold group-hover:text-kingdom">
                    <SocialIcon platform={s.platform} className="size-4" />
                  </span>
                  {s.label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
            {!youtube.url ? (
              <li className="text-sm">
                <Pending value="[YouTube channel link to be supplied]" />
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All Rights Reserved.
          </p>
          <Link href="/admin" className="link-underline self-start hover:text-white/80 sm:self-auto">
            Staff sign in
          </Link>
        </div>
      </div>
    </footer>
  );
}
