import { Suspense } from "react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getSlideEventOptions } from "@/server/queries/admin/slides";
import { createSlide } from "@/server/actions/admin/slides";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { slideFields } from "../slide-form-fields";

export const metadata = { title: "New slide" };

export default function NewSlidePage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("slides");
  if (!allowed) return <AccessDenied area="carousel slides" />;
  const events = await getSlideEventOptions();

  return (
    <>
      <AdminPageHeader
        title="New slide"
        description="Keep the headline short. The subtext should give a reason to act."
        backHref="/admin/slides"
        backLabel="All slides"
      />
      <AdminResourceForm
        action={createSlide}
        fields={slideFields({ events })}
        submitLabel="Create slide"
        cancelHref="/admin/slides"
      />
    </>
  );
}
