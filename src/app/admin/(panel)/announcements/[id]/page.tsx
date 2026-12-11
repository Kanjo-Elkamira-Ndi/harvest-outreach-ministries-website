import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminAnnouncement } from "@/server/queries/admin/announcements";
import {
  deleteAnnouncement,
  setAnnouncementStatus,
  updateAnnouncement,
} from "@/server/actions/admin/announcements";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import { PUBLISH_STATUS_LABELS, PUBLISH_STATUS_TONE } from "@/config/admin-labels";
import { textParam } from "@/lib/search-params";
import { announcementFields } from "../announcement-form-fields";

export const metadata = { title: "Edit announcement" };

const savedMessages: Record<string, string> = {
  created: "The announcement was created.",
  updated: "Your changes were saved.",
};

export default function EditAnnouncementPage({ params, searchParams }: PageProps<"/admin/announcements/[id]">) {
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
  params: PageProps<"/admin/announcements/[id]">["params"];
  searchParams: PageProps<"/admin/announcements/[id]">["searchParams"];
}) {
  const { allowed } = await authorizeAdminModule("announcements");
  if (!allowed) return <AccessDenied area="announcements" />;

  const { id } = await params;
  const query = await searchParams;
  const row = await getAdminAnnouncement(id);
  if (!row) notFound();
  const saved = savedMessages[textParam(query, "saved", 20)];

  return (
    <>
      <AdminPageHeader
        title={row.title}
        description="Edit the notice, its link or when it appears on the homepage."
        backHref="/admin/announcements"
        backLabel="All announcements"
      >
        <StatusBadge tone={PUBLISH_STATUS_TONE[row.status]}>{PUBLISH_STATUS_LABELS[row.status]}</StatusBadge>
        <ActionFormButton
          action={setAnnouncementStatus}
          fields={{ id: row.id, status: row.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }}
          label={row.status === "ACTIVE" ? "Deactivate" : "Activate"}
          pendingLabel="Saving…"
        />
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6">
        <AdminResourceForm
          action={updateAnnouncement}
          fields={announcementFields(row)}
          submitLabel="Save changes"
          cancelHref="/admin/announcements"
          hidden={{ id: row.id }}
        />
      </div>

      <section className="mt-10 max-w-4xl rounded-lg border border-destructive/20 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-destructive">Delete announcement</h2>
        <p className="mt-1 text-sm text-stone">This cannot be undone. Deactivating keeps the text for later.</p>
        <div className="mt-4">
          <ActionFormButton
            action={deleteAnnouncement}
            fields={{ id: row.id }}
            label="Delete announcement"
            pendingLabel="Deleting…"
            confirm={`Delete “${row.title}”?`}
            variant="ghost"
            icon={<Trash2 aria-hidden />}
          />
        </div>
      </section>
    </>
  );
}
