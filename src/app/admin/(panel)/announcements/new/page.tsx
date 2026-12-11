import { Suspense } from "react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { createAnnouncement } from "@/server/actions/admin/announcements";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { announcementFields } from "../announcement-form-fields";

export const metadata = { title: "New announcement" };

export default function NewAnnouncementPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("announcements");
  if (!allowed) return <AccessDenied area="announcements" />;

  return (
    <>
      <AdminPageHeader
        title="New announcement"
        description="Publish a short notice on the homepage, or set it as the banner."
        backHref="/admin/announcements"
        backLabel="All announcements"
      />
      <AdminResourceForm
        action={createAnnouncement}
        fields={announcementFields()}
        submitLabel="Create announcement"
        cancelHref="/admin/announcements"
      />
    </>
  );
}
