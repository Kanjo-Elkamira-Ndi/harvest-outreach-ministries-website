import { Suspense } from "react";
import Link from "next/link";
import { CalendarPlus, Eye, Pencil } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminEvents } from "@/server/queries/admin/events";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { FilterBar, FilterField } from "@/components/admin/filter-bar";
import { Pagination } from "@/components/admin/pagination";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectInput } from "@/components/forms/select-input";
import { EVENT_KIND_LABELS, EVENT_STATUS_LABELS, EVENT_STATUS_TONE } from "@/config/admin-labels";
import { formatDateRange } from "@/lib/dates";
import { PAGE_SIZE, queryHref, textParam } from "@/lib/search-params";
import type { EventStatus } from "@/generated/prisma/enums";

export const metadata = { title: "Events" };

const statusValues = ["ALL", "DRAFT", "PUBLISHED", "COMPLETED"] as const;

export default function EventsPage({ searchParams }: PageProps<"/admin/events">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/events">["searchParams"] }) {
  const { allowed } = await authorizeAdminModule("events");
  if (!allowed) return <AccessDenied area="events" />;

  const params = await searchParams;
  const q = textParam(params, "q");
  const statusParam = textParam(params, "status", 20).toUpperCase();
  const status = (statusValues as readonly string[]).includes(statusParam)
    ? (statusParam as EventStatus | "ALL")
    : "ALL";
  const page = Math.max(1, Number(textParam(params, "page", 8)) || 1);

  const { rows, total, pageCount } = await getAdminEvents({ q, status, page, pageSize: PAGE_SIZE });
  const filters = { q, status: status === "ALL" ? undefined : status };

  return (
    <>
      <AdminPageHeader
        title="Events"
        description="Create programmes, open registration and publish them to the public events page."
      >
        <Button asChild>
          <Link href="/admin/events/new">
            <CalendarPlus aria-hidden /> New event
          </Link>
        </Button>
      </AdminPageHeader>

      <FilterBar action="/admin/events" resetHref="/admin/events">
        <FilterField label="Search">
          <Input name="q" defaultValue={q} placeholder="Title, theme or venue" className="w-64" />
        </FilterField>
        <FilterField label="Status">
          <SelectInput name="status" defaultValue={status} className="w-44">
            {statusValues.map((value) => (
              <option key={value} value={value}>
                {value === "ALL" ? "All statuses" : EVENT_STATUS_LABELS[value]}
              </option>
            ))}
          </SelectInput>
        </FilterField>
      </FilterBar>

      <p className="mb-3 text-sm text-stone">
        {total} event{total === 1 ? "" : "s"}
        {q ? ` matching “${q}”` : ""}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          title={q || status !== "ALL" ? "No events match those filters" : "No events yet"}
          description={
            q || status !== "ALL"
              ? "Try a different search or status."
              : "Create the first event and publish it when the details are ready."
          }
        >
          <Button asChild size="sm">
            <Link href="/admin/events/new">Create an event</Link>
          </Button>
        </EmptyState>
      ) : (
        <AdminTable
          caption="Events"
          columns={[
            { label: "Event" },
            { label: "Dates" },
            { label: "Status" },
            { label: "Registrations" },
            { label: "Actions", className: "text-right" },
          ]}
        >
          {rows.map((event) => (
            <tr key={event.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4">
                <Link href={`/admin/events/${event.id}`} className="font-semibold text-kingdom hover:text-royal">
                  {event.title}
                </Link>
                <p className="mt-0.5 text-xs text-stone">
                  {EVENT_KIND_LABELS[event.kind]}
                  {event.theme ? ` · ${event.theme}` : ""}
                </p>
                {event.parent ? <p className="mt-1 text-xs text-royal">Part of {event.parent.title}</p> : null}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-stone">
                {formatDateRange(event.startDate, event.endDate)}
              </td>
              <td className="px-4 py-4">
                <StatusBadge tone={EVENT_STATUS_TONE[event.status]}>{EVENT_STATUS_LABELS[event.status]}</StatusBadge>
                <p className="mt-1 text-xs text-stone">
                  {event.registrationOpen ? "Registration open" : "Registration closed"}
                  {event.capacity != null ? ` · ${event.capacity} seats` : ""}
                </p>
              </td>
              <td className="px-4 py-4 text-stone">
                {event._count.registrations}
                {event._count.programs > 0 ? (
                  <span className="block text-xs">{event._count.programs} programmes</span>
                ) : null}
              </td>
              <td className="px-4 py-4">
                <div className="flex justify-end gap-1">
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${event.title}`}>
                    <Link href={`/admin/events/${event.id}`}>
                      <Pencil aria-hidden />
                    </Link>
                  </Button>
                  {event.status === "PUBLISHED" ? (
                    <Button asChild variant="ghost" size="icon-sm" aria-label={`View ${event.title} on the website`}>
                      <Link href={`/events/${event.slug}`} target="_blank" rel="noreferrer">
                        <Eye aria-hidden />
                      </Link>
                    </Button>
                  ) : null}
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}

      <Pagination
        page={page}
        pageCount={pageCount}
        hrefForPage={(value) => queryHref("/admin/events", { ...filters, page: value })}
      />
    </>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading events">
      <div className="mb-8 h-14 w-64 animate-pulse rounded bg-white" />
      <div className="mb-6 h-24 animate-pulse rounded-lg bg-white" />
      <div className="h-96 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
