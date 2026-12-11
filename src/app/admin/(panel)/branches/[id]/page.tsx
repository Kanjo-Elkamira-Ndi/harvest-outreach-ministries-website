import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminBranch } from "@/server/queries/admin/branches";
import {
  deleteBranch,
  deleteService,
  moveService,
  updateBranch,
} from "@/server/actions/admin/branches";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import { Button } from "@/components/ui/button";
import {
  BRANCH_STATUS_LABELS,
  BRANCH_STATUS_TONE,
  SERVICE_TYPE_LABELS,
  WEEKDAY_LABELS,
} from "@/config/admin-labels";
import { textParam } from "@/lib/search-params";
import { branchFields } from "../branch-form-fields";

export const metadata = { title: "Edit branch" };

const savedMessages: Record<string, string> = {
  created: "The branch was created.",
  updated: "Your changes were saved.",
  service: "The service list was updated.",
};

export default function EditBranchPage({ params, searchParams }: PageProps<"/admin/branches/[id]">) {
  return (
    <div className="mx-auto max-w-6xl">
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
  params: PageProps<"/admin/branches/[id]">["params"];
  searchParams: PageProps<"/admin/branches/[id]">["searchParams"];
}) {
  const { allowed } = await authorizeAdminModule("branches");
  if (!allowed) return <AccessDenied area="branches and services" />;

  const { id } = await params;
  const query = await searchParams;
  const row = await getAdminBranch(id);
  if (!row) notFound();
  const saved = savedMessages[textParam(query, "saved", 20)];

  return (
    <>
      <AdminPageHeader
        title={row.name}
        description={`${row.city} · ${row.services.length} service${row.services.length === 1 ? "" : "s"}`}
        backHref="/admin/branches"
        backLabel="All branches"
      >
        <StatusBadge tone={BRANCH_STATUS_TONE[row.status]}>{BRANCH_STATUS_LABELS[row.status]}</StatusBadge>
        {row.isHeadquarters ? <span className="text-sm font-semibold text-gold-deep">Headquarters</span> : null}
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <AdminResourceForm
            action={updateBranch}
            fields={branchFields(row)}
            submitLabel="Save branch"
            cancelHref="/admin/branches"
            hidden={{ id: row.id }}
          />
        </div>

        <aside className="space-y-5">
          <section className="rounded-lg border bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-semibold text-kingdom">Weekly services</h2>
              <Button asChild variant="outline" size="sm">
                <Link href={`/admin/branches/${row.id}/services/new`}>
                  <Plus aria-hidden /> Add
                </Link>
              </Button>
            </div>
            <p className="mt-1 text-sm text-stone">Ordered as they appear on the public branch page.</p>

            {row.services.length === 0 ? (
              <p className="mt-4 rounded-md border border-dashed px-3 py-4 text-sm text-stone">
                No services yet.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-hairline">
                {row.services.map((service) => (
                  <li key={service.id} className="py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium text-charcoal">{service.name}</p>
                        <p className="text-xs text-stone">
                          {WEEKDAY_LABELS[service.dayOfWeek]} · {service.startTime}
                          {service.endTime ? `–${service.endTime}` : ""} · {SERVICE_TYPE_LABELS[service.type]}
                        </p>
                      </div>
                      <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${service.name}`}>
                        <Link href={`/admin/branches/${row.id}/services/${service.id}`}>
                          <Pencil aria-hidden />
                        </Link>
                      </Button>
                    </div>
                    <div className="mt-1 flex flex-wrap items-start gap-1">
                      <ActionFormButton
                        action={moveService}
                        fields={{ branchId: row.id, id: service.id, direction: "up" }}
                        label="Up"
                        pendingLabel="Moving…"
                        size="sm"
                        variant="ghost"
                        icon={<ArrowUp aria-hidden />}
                      />
                      <ActionFormButton
                        action={moveService}
                        fields={{ branchId: row.id, id: service.id, direction: "down" }}
                        label="Down"
                        pendingLabel="Moving…"
                        size="sm"
                        variant="ghost"
                        icon={<ArrowDown aria-hidden />}
                      />
                      <ActionFormButton
                        action={deleteService}
                        fields={{ branchId: row.id, id: service.id }}
                        label="Remove"
                        pendingLabel="Removing…"
                        confirm={`Remove ${service.name}?`}
                        size="sm"
                        variant="ghost"
                        icon={<Trash2 aria-hidden />}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-lg border border-destructive/20 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-destructive">Delete branch</h2>
            <p className="mt-1 text-sm text-stone">
              Branches with launch sign-ups cannot be deleted. Mark them inactive instead.
            </p>
            <div className="mt-4">
              <ActionFormButton
                action={deleteBranch}
                fields={{ id: row.id }}
                label="Delete branch"
                pendingLabel="Deleting…"
                confirm={`Delete ${row.name}? Its services will be removed too.`}
                variant="ghost"
                icon={<Trash2 aria-hidden />}
              />
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
