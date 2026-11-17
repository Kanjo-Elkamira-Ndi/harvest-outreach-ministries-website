import Link from "next/link";
import { socialLinks } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SocialIcon } from "@/components/shared/social-icons";

export function ConnectSection() {
  return (
    <section aria-labelledby="connect-title" className="on-dark bg-royal text-white">
      <div className="container-site grid gap-14 py-20 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="connect-title" className="font-display text-display-md">
            Stay connected
          </h2>
          <p className="mt-4 max-w-md text-lg text-white/80">
            Follow the ministry for service highlights, announcements and programme updates.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {socialLinks.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg border border-white/20 p-4 transition-[border-color,background-color] duration-300 hover:border-gold hover:bg-white/5"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-gold group-hover:text-kingdom">
                    <SocialIcon platform={s.platform} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{s.label}</span>
                    <span className="block truncate text-sm text-white/65">{s.handle}</span>
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:border-l lg:border-white/15 lg:pl-20">
          <h2 className="font-display text-display-md">Visit or get in touch</h2>
          <p className="mt-4 max-w-md text-lg text-white/80">
            Find the branch nearest to you, or send us a message and the church office will reply.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/branches">Find a branch</Link>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
