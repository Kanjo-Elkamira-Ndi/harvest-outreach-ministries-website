"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/** Route-level error boundary. Never shows internal details to visitors. */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="grid min-h-[70svh] place-items-center bg-white px-4 pt-28 text-center">
      <div>
        <h1 className="font-display text-display-md text-kingdom">This page didn’t load</h1>
        <p className="mx-auto mt-4 max-w-md text-stone">
          Something went wrong on our side. Try again, or return to the homepage.
          {error.digest ? <span className="mt-2 block text-xs">Reference: {error.digest}</span> : null}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="outline"><Link href="/">Homepage</Link></Button>
        </div>
      </div>
    </section>
  );
}
