import Link from "next/link";
import { home } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/** Content guide §1.10 — closing invitation. */
export function InvitationSection() {
  return (
    <section aria-labelledby="invitation-title" className="bg-white py-24 md:py-32">
      <Reveal className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <div className="gilt-rule mx-auto w-24" aria-hidden />
          <h2 id="invitation-title" className="mt-10 font-display text-display-lg text-kingdom">
            {home.invitation.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-stone">{home.invitation.body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/branches">Plan your visit</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
