import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eye, Plus, Trash2, Undo2 } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminEvent, getEventParentOptions } from "@/server/queries/admin/events";
import {
  deleteEvent,
  setEventStatus,
  updateEvent,
} from "@/server/actions/admin/events";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import { Button } from "@/components/ui/button";
import { EVENT_KIND_LABELS, EVENT_STATUS_LABELS, EVENT_STATUS_TONE } from "@/config/admin-labels";
import { formatDateRange } from "@/lib/dates";
import { textParam } from "@/lib/search-params";
import { eventFields } from "../event-form-fields";

export const metadata = { title: "Edit event" };

const savedMessages: Record<string, string> = {
  created: "The event was created.",
  updated: "Your changes were saved.",
  status: "The event status was updated.",
};

export default function EditEventPage({ params, searchParams }: PageProps<"/admin/events/[id]">) {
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
  params: PageProps<"/admin/events/[id]">["params"];
  searchParams: PageProps<"/admin/events/[id]">["searchParams"];
}) {
  const { allowed } = await authorizeAdminModule("events");
  if (!allowed) return <AccessDenied area="events" />;

  const { id } = await params;
  const query = await searchParams;
  const event = await getAdminEvent(id);
  if (!event) notFound();

  const parents = await getEventParentOptions(id);
  const saved = savedMessages[textParam(query, "saved", 20)];

  return (
    <>
      <AdminPageHeader
        title={event.title}
        description={`${EVENT_KIND_LABELS[event.kind]} · ${formatDateRange(event.startDate, event.endDate)}`}
        backHref="/admin/events"
        backLabel="All events"
      >
        <StatusBadge tone={EVENT_STATUS_TONE[event.status]}>{EVENT_STATUS_LABELS[event.status]}</StatusBadge>
        {event.status === "PUBLISHED" ? (
          <Button asChild variant="outline" size="sm">
            <Link href={`/events/${event.slug}`} target="_blank" rel="noreferrer">
              <Eye aria-hidden /> View page
            </Link>
          </Button>
        ) : null}
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <AdminResourceForm
            action={updateEvent}
            fields={eventFields({ parents, event })}
            submitLabel="Save changes"
            cancelHref="/admin/events"
            hidden={{ id: event.id }}
          />
        </div>

        <aside className="space-y-5">
          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Publishing</h2>
            <p className="mt-1 text-sm text-stone">
              Published events appear on the public site. Draft events stay private.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {event.status !== "PUBLISHED" ? (
                <ActionFormButton
                  action={setEventStatus}
                  fields={{ id: event.id, status: "PUBLISHED" }}
                  label="Publish"
                  pendingLabel="Publishing…"
                  variant="primary"
                />
              ) : null}
              {event.status !== "DRAFT" ? (
                <ActionFormButton
                  action={setEventStatus}
                  fields={{ id: event.id, status: "DRAFT" }}
                  label="Unpublish"
                  pendingLabel="Unpublishing…"
                  icon={<Undo2 aria-hidden />}
                />
              ) : null}
              {event.status !== "COMPLETED" ? (
                <ActionFormButton
                  action={setEventStatus}
                  fields={{ id: event.id, status: "COMPLETED" }}
                  label="Mark completed"
                  pendingLabel="Saving…"
                />
              ) : null}
            </div>
          </section>

          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Registrations</h2>
            <p className="mt-1 text-sm text-stone">
              {event._count.registrations} registration{event._count.registrations === 1 ? "" : "s"} for this event.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href={`/admin/registrations?eventId=${event.id}`}>View registrations</Link>
            </Button>
          </section>

          {event.parentId === null && event.programs.length > 0 ? (
            <section className="rounded-lg border bg-white p-5">
              <h2 className="font-display text-lg font-semibold text-kingdom">Programmes</h2>
              <ul className="mt-3 divide-y divide-hairline text-sm">
                {event.programs.map((program) => (
                  <li key={program.id} className="flex items-center justify-between gap-3 py-2">
                    <Link href={`/admin/events/${program.id}`} className="font-medium text-royal hover:underline">
                      {program.title}
                    </Link>
                    <span className="text-xs text-stone">{program.registrationOpen ? "Open" : "Closed"}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="ghost" size="sm" className="mt-3">
                <Link href={`/admin/events/new?parent=${event.id}`}>
                  <Plus aria-hidden /> Add a programme
                </Link>
              </Button>
            </section>
          ) : null}

          <section className="rounded-lg border border-destructive/20 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-destructive">Delete event</h2>
            <p className="mt-1 text-sm text-stone">
              Only events without registrations or programmes can be deleted. Otherwise unpublish or complete it.
            </p>
            <div className="mt-4">
              <ActionFormButton
                action={deleteEvent}
                fields={{ id: event.id }}
                label="Delete event"
                pendingLabel="Deleting…"
                confirm={`Delete “${event.title}”? This cannot be undone.`}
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
