import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminBranch, getAdminService } from "@/server/queries/admin/branches";
import { deleteService, updateService } from "@/server/actions/admin/branches";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { serviceFields } from "../../../branch-form-fields";

export const metadata = { title: "Edit service" };

export default function EditServicePage({ params }: PageProps<"/admin/branches/[id]/services/[serviceId]">) {
  return (
    <div className="mx-auto max-w-4xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content params={params} />
      </Suspense>
    </div>
  );
}

async function Content({ params }: { params: PageProps<"/admin/branches/[id]/services/[serviceId]">["params"] }) {
  const { allowed } = await authorizeAdminModule("branches");
  if (!allowed) return <AccessDenied area="branches and services" />;

  const { id, serviceId } = await params;
  const [branch, service] = await Promise.all([getAdminBranch(id), getAdminService(id, serviceId)]);
  if (!branch || !service) notFound();

  return (
    <>
      <AdminPageHeader
        title={service.name}
        description={`Weekly service at ${branch.name}.`}
        backHref={`/admin/branches/${branch.id}`}
        backLabel={branch.name}
      />
      <AdminResourceForm
        action={updateService}
        fields={serviceFields(service)}
        submitLabel="Save service"
        cancelHref={`/admin/branches/${branch.id}`}
        hidden={{ id: service.id, branchId: branch.id }}
      />

      <section className="mt-10 max-w-4xl rounded-lg border border-destructive/20 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-destructive">Remove service</h2>
        <p className="mt-1 text-sm text-stone">This removes the service from the public schedule.</p>
        <div className="mt-4">
          <ActionFormButton
            action={deleteService}
            fields={{ branchId: branch.id, id: service.id }}
            label="Remove service"
            pendingLabel="Removing…"
            confirm={`Remove ${service.name}?`}
            variant="ghost"
            icon={<Trash2 aria-hidden />}
          />
        </div>
      </section>
    </>
  );
}
