import { Suspense } from "react";
import { notFound } from "next/navigation";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminBranch } from "@/server/queries/admin/branches";
import { addService } from "@/server/actions/admin/branches";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { serviceFields } from "../../../branch-form-fields";

export const metadata = { title: "New service" };

export default function NewServicePage({ params }: PageProps<"/admin/branches/[id]/services/new">) {
  return (
    <div className="mx-auto max-w-4xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content params={params} />
      </Suspense>
    </div>
  );
}

async function Content({ params }: { params: PageProps<"/admin/branches/[id]/services/new">["params"] }) {
  const { allowed } = await authorizeAdminModule("branches");
  if (!allowed) return <AccessDenied area="branches and services" />;
  const { id } = await params;
  const branch = await getAdminBranch(id);
  if (!branch) notFound();

  return (
    <>
      <AdminPageHeader
        title="Add a service"
        description={`A weekly service at ${branch.name}.`}
        backHref={`/admin/branches/${branch.id}`}
        backLabel={branch.name}
      />
      <AdminResourceForm
        action={addService}
        fields={serviceFields()}
        submitLabel="Add service"
        cancelHref={`/admin/branches/${branch.id}`}
        hidden={{ branchId: branch.id }}
      />
    </>
  );
}
