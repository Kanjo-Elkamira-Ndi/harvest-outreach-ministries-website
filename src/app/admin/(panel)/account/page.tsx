import { Suspense } from "react";
import { getAccountOverview } from "@/server/queries/admin-dashboard";
import { ChangePasswordForm } from "@/components/admin/change-password-form";
import { FormAlert } from "@/components/forms/form-alert";
import { ROLE_LABEL } from "@/lib/roles";
import { textParam } from "@/lib/search-params";

export const metadata = { title: "Account" };

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export default function AccountPage({ searchParams }: PageProps<"/admin/account">) {
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-display-sm text-kingdom">Account & password</h1>
      <Suspense fallback={<div className="mt-6 h-12 animate-pulse rounded bg-white" />}>
        <ChangeNotice searchParams={searchParams} />
      </Suspense>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <section aria-labelledby="details" className="rounded-lg border bg-white p-6 md:p-8">
          <h2 id="details" className="font-display text-2xl font-semibold text-kingdom">
            Your details
          </h2>
          <Suspense fallback={<div className="mt-6 h-48 animate-pulse rounded bg-muted" />}>
            <Details />
          </Suspense>
        </section>
        <section aria-labelledby="password" className="rounded-lg border bg-white p-6 md:p-8">
          <h2 id="password" className="font-display text-2xl font-semibold text-kingdom">
            Change password
          </h2>
          <p className="mt-1 mb-6 text-sm text-stone">
            Changing your password signs you out on every other device.
          </p>
          <ChangePasswordForm />
        </section>
      </div>
    </div>
  );
}

async function ChangeNotice({ searchParams }: { searchParams: PageProps<"/admin/account">["searchParams"] }) {
  const params = await searchParams;
  const forced = textParam(params, "change", 10) === "1";
  if (!forced) return null;
  return (
    <div className="mt-6">
      <FormAlert tone="success">
        Choose a new password below before you continue. This replaces the temporary password you were given.
      </FormAlert>
    </div>
  );
}

async function Details() {
  const a = await getAccountOverview();
  const rows: [string, string][] = [
    ["Name", a.fullName],
    ["Email", a.email],
    ["Role", ROLE_LABEL[a.role]],
    ["Last sign-in", a.lastLoginAt ? `${dateTime.format(a.lastLoginAt)} WAT` : "—"],
    ["Active sessions", String(a.activeSessions)],
  ];
  return (
    <dl className="mt-6 divide-y divide-hairline">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 text-sm">
          <dt className="text-stone">{k}</dt>
          <dd className="font-medium break-words text-charcoal">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
