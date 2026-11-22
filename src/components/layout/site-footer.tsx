import Link from "next/link";
import { cacheLife } from "next/cache";
import { footerNav } from "@/config/navigation";
import { contact, founders, site, socialLinks } from "@/content/site";
import { SocialIcon } from "@/components/shared/social-icons";
import { Pending } from "@/components/shared/pending";
import { BrandLockup } from "./logo";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="on-dark relative bg-kingdom-900 text-white/80">
      <div className="gilt-rule" aria-hidden />
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12 md:py-20">
        <div className="col-span-2 md:col-span-5">
          <Link href="/" className="inline-block rounded-sm" aria-label={`${site.name} — home`}>
            <BrandLockup className="w-32 md:w-36" sizes="144px" />
          </Link>
          <p className="mt-6 font-display text-2xl leading-tight font-semibold text-white">{site.name}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-white/70">
            A church family in {site.city}, {site.country}, with three branches, a School of Ministry, and Harvest
            Tribe Global coming soon to the USA. Our Founders are based in {founders.basedIn}.
          </p>
          <ul className="mt-8 flex gap-3" aria-label="Social media">
            {socialLinks.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/15 py-2 pr-4 pl-2 text-sm text-white/85 transition-colors hover:border-gold hover:text-white"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/5 transition-colors group-hover:bg-gold group-hover:text-kingdom">
                    <SocialIcon platform={s.platform} className="size-4" />
                  </span>
                  {s.label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="md:col-span-2" aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="font-sans text-sm font-semibold text-gold">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {footerNav.explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="md:col-span-2" aria-labelledby="footer-visit">
          <h2 id="footer-visit" className="font-sans text-sm font-semibold text-gold">
            Visit
          </h2>
          <ul className="mt-4 space-y-3">
            {footerNav.visit.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 md:col-span-3">
          <h2 className="font-sans text-sm font-semibold text-gold">Get in touch</h2>
          <dl className="mt-4 space-y-3 text-white/80">
            <div>
              <dt className="sr-only">Email</dt>
              <dd>
                <Pending value={contact.email} />
              </dd>
            </div>
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>
                <Pending value={contact.phone} />
              </dd>
            </div>
            <div>
              <dt className="sr-only">Address</dt>
              <dd>
                <Pending value={contact.address} />
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <Link href="/admin" className="link-underline self-start hover:text-white/80 sm:self-auto">
            Staff sign in
          </Link>
        </div>
      </div>
    </footer>
  );
}
