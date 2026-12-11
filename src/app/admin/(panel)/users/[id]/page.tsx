import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KeyRound } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminUser } from "@/server/queries/admin/users";
import { resetUserPassword, updateUser } from "@/server/actions/admin/users";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import { ROLE_LABELS } from "@/config/admin-labels";
import { textParam } from "@/lib/search-params";
import { passwordResetFields, userEditFields } from "../user-form-fields";

export const metadata = { title: "Edit administrator" };

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

const savedMessages: Record<string, string> = {
  created: "The administrator account was created.",
  updated: "The account was updated.",
  password: "The temporary password was set. Share it privately.",
};

export default function EditUserPage({ params, searchParams }: PageProps<"/admin/users/[id]">) {
  return (
    <div className="mx-auto max-w-5xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({
  params,
  searchParams,
}: {
  params: PageProps<"/admin/users/[id]">["params"];
  searchParams: PageProps<"/admin/users/[id]">["searchParams"];
}) {
  const { user: actor, allowed } = await authorizeAdminModule("users");
  if (!allowed) return <AccessDenied area="administrator accounts" />;

  const { id } = await params;
  const query = await searchParams;
  const row = await getAdminUser(id);
  if (!row) notFound();
  const saved = savedMessages[textParam(query, "saved", 20)];
  const isSelf = row.id === actor.id;

  return (
    <>
      <AdminPageHeader
        title={row.fullName}
        description={`${ROLE_LABELS[row.role]} · ${row.email}`}
        backHref="/admin/users"
        backLabel="All administrators"
      >
        <StatusBadge tone={row.isActive ? "success" : "neutral"}>{row.isActive ? "Active" : "Inactive"}</StatusBadge>
        {isSelf ? (
          <Link href="/admin/account" className="text-sm font-medium text-royal hover:underline">
            Manage your own account
          </Link>
        ) : null}
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section>
          <AdminResourceForm
            action={updateUser}
            fields={userEditFields(row)}
            submitLabel="Save changes"
            cancelHref="/admin/users"
            hidden={{ id: row.id }}
          />
        </section>

        <aside className="space-y-5">
          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Account</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-stone">Created</dt>
                <dd className="font-medium text-charcoal">{dateTime.format(row.createdAt)} WAT</dd>
              </div>
              <div>
                <dt className="text-stone">Last sign-in</dt>
                <dd className="font-medium text-charcoal">
                  {row.lastLoginAt ? `${dateTime.format(row.lastLoginAt)} WAT` : "Never"}
                </dd>
              </div>
              <div>
                <dt className="text-stone">Active sessions</dt>
                <dd className="font-medium text-charcoal">{row._count.sessions}</dd>
              </div>
              <div>
                <dt className="text-stone">Password change</dt>
                <dd className="font-medium text-charcoal">
                  {row.mustChangePassword ? "Required at next sign-in" : "Up to date"}
                </dd>
              </div>
            </dl>
          </section>

          {!isSelf ? (
            <section className="rounded-lg border bg-white p-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-kingdom">
                <KeyRound className="size-5 text-royal" aria-hidden /> Reset password
              </h2>
              <p className="mt-1 mb-4 text-sm text-stone">
                Sets a temporary password, signs out this administrator everywhere and asks them to choose a new one.
              </p>
              <AdminResourceForm
                action={resetUserPassword}
                fields={passwordResetFields()}
                submitLabel="Set temporary password"
                hidden={{ id: row.id }}
              />
            </section>
          ) : null}
        </aside>
      </div>
    </>
  );
}
