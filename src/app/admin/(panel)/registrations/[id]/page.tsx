import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Mail, Phone, RotateCcw, XCircle } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminRegistration } from "@/server/queries/admin/registrations";
import {
  cancelRegistration,
  restoreRegistration,
  saveRegistrationNotes,
} from "@/server/actions/admin/registrations";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import { REGISTRATION_STATUS_LABELS, REGISTRATION_STATUS_TONE, ATTENDANCE_LABELS } from "@/config/admin-labels";
import { formatDateRange } from "@/lib/dates";
import { textParam } from "@/lib/search-params";

export const metadata = { title: "Registration" };

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

const savedMessages: Record<string, string> = {
  cancelled: "The registration was cancelled and the seat released.",
  restored: "The registration was confirmed again.",
  notes: "The internal note was saved.",
};

export default function RegistrationPage({ params, searchParams }: PageProps<"/admin/registrations/[id]">) {
  return (
    <div className="mx-auto max-w-5xl">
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
  params: PageProps<"/admin/registrations/[id]">["params"];
  searchParams: PageProps<"/admin/registrations/[id]">["searchParams"];
}) {
  const { allowed } = await authorizeAdminModule("registrations");
  if (!allowed) return <AccessDenied area="registrations" />;

  const { id } = await params;
  const query = await searchParams;
  const row = await getAdminRegistration(id);
  if (!row) notFound();
  const saved = savedMessages[textParam(query, "saved", 20)];

  const rows: [string, React.ReactNode][] = [
    ["Reference", <span key="reference" className="font-mono font-semibold">{row.referenceNumber}</span>],
    ["Full name", row.fullName],
    ["Email", <a key="email" href={`mailto:${row.email}`} className="text-royal hover:underline">{row.email}</a>],
    ["Phone / WhatsApp", <a key="phone" href={`tel:${row.phoneNumber}`} className="text-royal hover:underline">{row.phoneNumber}</a>],
    ["Programme", <Link key="event" href={`/admin/events/${row.event.id}`} className="text-royal hover:underline">{row.event.title}</Link>],
    ["Event dates", formatDateRange(row.event.startDate, row.event.endDate)],
    ["Venue", row.event.venue ?? "—"],
    ["Attendance", ATTENDANCE_LABELS[row.attendanceType]],
    ["Registered", `${dateTime.format(row.registeredAt)} WAT`],
    ["Status", <StatusBadge key="status" tone={REGISTRATION_STATUS_TONE[row.status]}>{REGISTRATION_STATUS_LABELS[row.status]}</StatusBadge>],
  ];
  if (row.cancelledAt) {
    rows.push(["Cancelled", `${dateTime.format(row.cancelledAt)} WAT`]);
    rows.push(["Cancelled by", row.cancelledBy?.fullName ?? "—"]);
  }

  return (
    <>
      <AdminPageHeader
        title={row.fullName}
        description={`Registration ${row.referenceNumber} for ${row.event.title}.`}
        backHref="/admin/registrations"
        backLabel="All registrations"
      >
        {row.status === "CONFIRMED" ? (
          <ActionFormButton
            action={cancelRegistration}
            fields={{ id: row.id }}
            label="Cancel registration"
            pendingLabel="Cancelling…"
            confirm={`Cancel ${row.referenceNumber}? The seat will be released.`}
            variant="ghost"
            icon={<XCircle aria-hidden />}
          />
        ) : (
          <ActionFormButton
            action={restoreRegistration}
            fields={{ id: row.id }}
            label="Restore registration"
            pendingLabel="Restoring…"
            variant="primary"
            icon={<RotateCcw aria-hidden />}
          />
        )}
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="rounded-lg border bg-white p-6">
          <h2 className="font-display text-xl font-semibold text-kingdom">Registration details</h2>
          <dl className="mt-4 divide-y divide-hairline text-sm">
            {rows.map(([label, value], index) => (
              <div key={`${label}-${index}`} className="grid grid-cols-[10rem_1fr] gap-4 py-3">
                <dt className="text-stone">{label}</dt>
                <dd className="font-medium break-words text-charcoal">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={`mailto:${row.email}?subject=${encodeURIComponent(`Your registration ${row.referenceNumber}`)}`}
              className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-4 py-2 text-sm font-semibold text-royal hover:bg-royal-100/60"
            >
              <Mail className="size-4" aria-hidden /> Email participant
            </a>
            <a
              href={`tel:${row.phoneNumber}`}
              className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-4 py-2 text-sm font-semibold text-royal hover:bg-royal-100/60"
            >
              <Phone className="size-4" aria-hidden /> Call
            </a>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Seat status</h2>
            <div className="mt-3 flex items-start gap-3 text-sm text-stone">
              {row.status === "CONFIRMED" ? (
                <>
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden />
                  This registration currently holds one seat.
                </>
              ) : (
                <>
                  <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
                  This seat has been released. Restoring is only possible when the programme has room.
                </>
              )}
            </div>
          </section>

          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Internal note</h2>
            <p className="mt-1 mb-4 text-sm text-stone">Visible to administrators only.</p>
            <AdminResourceForm
              action={saveRegistrationNotes}
              fields={[
                {
                  name: "notes",
                  label: "Note",
                  type: "textarea",
                  rows: 5,
                  full: true,
                  defaultValue: row.notes,
                  hint: "For check-in, accessibility or follow-up details.",
                },
              ]}
              submitLabel="Save note"
              hidden={{ id: row.id }}
            />
          </section>
        </aside>
      </div>
    </>
  );
}
