import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="on-dark grid min-h-[80svh] place-items-center bg-kingdom px-4 pt-24 text-center text-white">
      <div>
        <p className="label-gold">Page not found</p>
        <h1 className="mt-4 font-display text-display-lg">We couldn’t find that page</h1>
        <p className="mx-auto mt-4 max-w-md text-white/75">The link may be out of date, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="gold"><Link href="/">Go to the homepage</Link></Button>
          <Button asChild variant="light"><Link href="/events">See upcoming events</Link></Button>
        </div>
      </div>
    </section>
  );
}
