import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getSession } from "@/server/auth/dal";
import { safeAdminRedirect } from "@/lib/roles";
import { LoginForm } from "@/components/admin/login-form";
import { BrandLockup, Logo } from "@/components/layout/logo";
import { site } from "@/content/site";

export const metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* Brand panel */}
      <aside className="on-dark relative isolate hidden overflow-hidden bg-kingdom p-12 text-white lg:flex lg:flex-col">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_70%_25%,rgba(212,175,55,.18),transparent_65%),radial-gradient(60%_60%_at_0%_100%,rgba(75,29,114,.9),transparent_70%)]"
        />
        <div className="gilt-edge absolute inset-y-0 right-0 w-[5px]" aria-hidden />
        <BrandLockup className="w-40" sizes="160px" />
        <div className="mt-auto max-w-md">
          <p className="label-gold">Website administration</p>
          <p className="mt-4 font-display text-display-md leading-tight">
            Manage events, registrations and the homepage of {site.localName}.
          </p>
          <p className="mt-6 text-white/65">
            Access is limited to authorised church staff.
          </p>
        </div>
      </aside>

      {/* Form */}
      <main id="main" className="flex flex-col px-5 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link href="/" className="group ml-auto inline-flex items-center gap-2 text-sm font-medium text-stone hover:text-royal">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            Back to the website
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
          <h1 className="font-display text-display-sm text-kingdom">Sign in</h1>
          <p className="mt-2 text-stone">Use the email address your administrator registered for you.</p>
          <div className="mt-10">
            <Suspense fallback={<FormSkeleton />}>
              <LoginGate searchParams={searchParams} />
            </Suspense>
          </div>
          <p className="mt-10 text-sm text-stone">
            Forgotten your password? Contact the website administrator.
          </p>
        </div>
      </main>
    </div>
  );
}

async function LoginGate({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? safeAdminRedirect(params.next) : undefined;
  // Already signed in? Go straight to the destination.
  if (await getSession()) redirect(next ?? "/admin");
  const notice = params["signed-out"] ? "You have been signed out." : undefined;
  return <LoginForm next={next && next !== "/admin" ? next : undefined} notice={notice} />;
}

function FormSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="h-[70px] animate-pulse rounded-md bg-muted" />
      <div className="h-[70px] animate-pulse rounded-md bg-muted" />
      <div className="h-13 animate-pulse rounded-full bg-muted" />
    </div>
  );
}
