import { Suspense } from "react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { createUser } from "@/server/actions/admin/users";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { userCreateFields } from "../user-form-fields";

export const metadata = { title: "New administrator" };

export default function NewUserPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("users");
  if (!allowed) return <AccessDenied area="administrator accounts" />;

  return (
    <>
      <AdminPageHeader
        title="New administrator"
        description="Create an account, then share the temporary password privately. Email delivery is not configured yet."
        backHref="/admin/users"
        backLabel="All administrators"
      />
      <AdminResourceForm
        action={createUser}
        fields={userCreateFields()}
        submitLabel="Create administrator"
        cancelHref="/admin/users"
      />
    </>
  );
}
