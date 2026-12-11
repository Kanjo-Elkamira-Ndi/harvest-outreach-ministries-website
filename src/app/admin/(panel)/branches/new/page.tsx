import { Suspense } from "react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { createBranch } from "@/server/actions/admin/branches";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { branchFields } from "../branch-form-fields";

export const metadata = { title: "New branch" };

export default function NewBranchPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("branches");
  if (!allowed) return <AccessDenied area="branches and services" />;

  return (
    <>
      <AdminPageHeader
        title="New branch"
        description="Add a location. Services can be added as soon as the branch exists."
        backHref="/admin/branches"
        backLabel="All branches"
      />
      <AdminResourceForm
        action={createBranch}
        fields={branchFields()}
        submitLabel="Create branch"
        cancelHref="/admin/branches"
      />
    </>
  );
}
