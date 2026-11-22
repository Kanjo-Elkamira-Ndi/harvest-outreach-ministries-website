import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Shown when a signed-in user opens a module their role doesn't include. */
export function AccessDenied({ area }: { area: string }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid place-items-center rounded-lg border bg-white px-6 py-20 text-center">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="size-6" aria-hidden />
        </span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-kingdom">You don’t have access to {area}</h1>
        <p className="mt-2 max-w-md text-stone">
          Your role doesn’t include this area. If you need it for your work, ask a super administrator to change
          your role.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/admin">Back to the dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
