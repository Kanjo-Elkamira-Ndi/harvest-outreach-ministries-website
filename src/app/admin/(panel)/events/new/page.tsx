import { Suspense } from "react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getEventParentOptions } from "@/server/queries/admin/events";
import { createEvent } from "@/server/actions/admin/events";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { textParam } from "@/lib/search-params";
import { eventFields } from "../event-form-fields";

export const metadata = { title: "New event" };

export default function NewEventPage({ searchParams }: PageProps<"/admin/events/new">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-white" />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/events/new">["searchParams"] }) {
  const { allowed } = await authorizeAdminModule("events");
  if (!allowed) return <AccessDenied area="events" />;
  const [parents, params] = await Promise.all([getEventParentOptions(), searchParams]);
  const parent = textParam(params, "parent", 64);

  return (
    <>
      <AdminPageHeader
        title="New event"
        description="Draft the event first. Nothing appears on the public site until the status is Published."
        backHref="/admin/events"
        backLabel="All events"
      />
      <AdminResourceForm
        action={createEvent}
        fields={eventFields({
          parents,
          defaultParentId: parents.some((p) => p.id === parent) ? parent : undefined,
        })}
        submitLabel="Create event"
        cancelHref="/admin/events"
      />
    </>
  );
}
