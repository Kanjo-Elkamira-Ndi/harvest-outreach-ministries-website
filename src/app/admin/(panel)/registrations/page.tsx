import { Suspense } from "react";
import Link from "next/link";
import { Download, Eye } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import {
  getAdminRegistrations,
  getRegistrationEventOptions,
} from "@/server/queries/admin/registrations";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { FilterBar, FilterField } from "@/components/admin/filter-bar";
import { Pagination } from "@/components/admin/pagination";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectInput } from "@/components/forms/select-input";
import {
  ATTENDANCE_LABELS,
  REGISTRATION_STATUS_LABELS,
  REGISTRATION_STATUS_TONE,
} from "@/config/admin-labels";
import { intParam, PAGE_SIZE, queryHref, textParam } from "@/lib/search-params";
import type { AttendanceType, RegistrationStatus } from "@/generated/prisma/enums";

export const metadata = { title: "Registrations" };

const statusValues = ["ALL", "CONFIRMED", "CANCELLED"] as const;
const attendanceValues = ["ALL", "IN_PERSON", "ONLINE"] as const;

const registeredAt = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export default function RegistrationsPage({ searchParams }: PageProps<"/admin/registrations">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/registrations">["searchParams"] }) {
  const { allowed } = await authorizeAdminModule("registrations");
  if (!allowed) return <AccessDenied area="registrations" />;

  const params = await searchParams;
  const q = textParam(params, "q");
  const eventId = textParam(params, "eventId", 64);
  const statusParam = textParam(params, "status", 20).toUpperCase();
  const attendanceParam = textParam(params, "attendance", 20).toUpperCase();
  const status = (statusValues as readonly string[]).includes(statusParam)
    ? (statusParam as RegistrationStatus | "ALL")
    : "ALL";
  const attendance = (attendanceValues as readonly string[]).includes(attendanceParam)
    ? (attendanceParam as AttendanceType | "ALL")
    : "ALL";
  const page = intParam(params, "page", { min: 1, max: 10_000, fallback: 1 });

  const [{ rows, total, confirmed, pageCount }, events] = await Promise.all([
    getAdminRegistrations({ q, eventId, status, attendance, page, pageSize: PAGE_SIZE }),
    getRegistrationEventOptions(),
  ]);

  const filters = {
    q,
    eventId,
    status: status === "ALL" ? undefined : status,
    attendance: attendance === "ALL" ? undefined : attendance,
  };

  return (
    <>
      <AdminPageHeader
        title="Registrations"
        description="Every seat booked through the public form. Export the filtered list for planning or check-in."
      >
        <Button asChild variant="outline">
          <Link href={queryHref("/admin/registrations/export", filters)}>
            <Download aria-hidden /> Export CSV
          </Link>
        </Button>
      </AdminPageHeader>

      <FilterBar action="/admin/registrations" resetHref="/admin/registrations">
        <FilterField label="Search">
          <Input name="q" defaultValue={q} placeholder="Reference, name, email or phone" className="w-64" />
        </FilterField>
        <FilterField label="Event">
          <SelectInput name="eventId" defaultValue={eventId} className="w-56">
            <option value="">All events</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </SelectInput>
        </FilterField>
        <FilterField label="Status">
          <SelectInput name="status" defaultValue={status} className="w-40">
            {statusValues.map((value) => (
              <option key={value} value={value}>
                {value === "ALL" ? "All statuses" : REGISTRATION_STATUS_LABELS[value]}
              </option>
            ))}
          </SelectInput>
        </FilterField>
        <FilterField label="Attendance">
          <SelectInput name="attendance" defaultValue={attendance} className="w-40">
            {attendanceValues.map((value) => (
              <option key={value} value={value}>
                {value === "ALL" ? "All types" : ATTENDANCE_LABELS[value]}
              </option>
            ))}
          </SelectInput>
        </FilterField>
      </FilterBar>

      <p className="mb-3 text-sm text-stone">
        {total} registration{total === 1 ? "" : "s"} · {confirmed} confirmed
        {q ? ` matching “${q}”` : ""}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          title={q || eventId || status !== "ALL" || attendance !== "ALL" ? "No registrations match" : "No registrations yet"}
          description="Registrations submitted through the public form will appear here."
        />
      ) : (
        <AdminTable
          caption="Registrations"
          columns={[
            { label: "Reference" },
            { label: "Person" },
            { label: "Event" },
            { label: "Attendance" },
            { label: "Status" },
            { label: "", className: "text-right" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4 whitespace-nowrap font-mono text-sm font-semibold text-kingdom">
                <Link href={`/admin/registrations/${row.id}`} className="hover:text-royal">
                  {row.referenceNumber}
                </Link>
                <p className="mt-1 font-sans text-xs font-normal text-stone">{registeredAt.format(row.registeredAt)}</p>
              </td>
              <td className="px-4 py-4">
                <p className="font-medium text-charcoal">{row.fullName}</p>
                <p className="text-xs break-all text-stone">{row.email}</p>
                <p className="text-xs text-stone">{row.phoneNumber}</p>
              </td>
              <td className="px-4 py-4 text-stone">{row.event.title}</td>
              <td className="px-4 py-4 text-stone">{ATTENDANCE_LABELS[row.attendanceType]}</td>
              <td className="px-4 py-4">
                <StatusBadge tone={REGISTRATION_STATUS_TONE[row.status]}>
                  {REGISTRATION_STATUS_LABELS[row.status]}
                </StatusBadge>
              </td>
              <td className="px-4 py-4">
                <div className="flex justify-end">
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Open ${row.referenceNumber}`}>
                    <Link href={`/admin/registrations/${row.id}`}>
                      <Eye aria-hidden />
                    </Link>
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}

      <Pagination
        page={page}
        pageCount={pageCount}
        hrefForPage={(value) => queryHref("/admin/registrations", { ...filters, page: value })}
      />
    </>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading registrations">
      <div className="mb-8 h-14 w-72 animate-pulse rounded bg-white" />
      <div className="mb-6 h-28 animate-pulse rounded-lg bg-white" />
      <div className="h-96 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
