import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Archive, CheckCheck, Mail, Phone, RotateCcw, Trash2 } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminMessage } from "@/server/queries/admin/messages";
import {
  archiveMessage,
  deleteMessage,
  markMessageRead,
  restoreMessage,
  saveMessageNotes,
} from "@/server/actions/admin/messages";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import {
  MESSAGE_REASON_LABELS,
  MESSAGE_STATUS_LABELS,
  MESSAGE_STATUS_TONE,
} from "@/config/admin-labels";
import { textParam } from "@/lib/search-params";

export const metadata = { title: "Message" };

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

const savedMessages: Record<string, string> = {
  read: "The message was marked as read.",
  restored: "The message was returned to the inbox.",
  notes: "The internal note was saved.",
};

export default function MessagePage({ params, searchParams }: PageProps<"/admin/messages/[id]">) {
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
  params: PageProps<"/admin/messages/[id]">["params"];
  searchParams: PageProps<"/admin/messages/[id]">["searchParams"];
}) {
  const { user, allowed } = await authorizeAdminModule("messages");
  if (!allowed) return <AccessDenied area="contact messages" />;

  const { id } = await params;
  const query = await searchParams;
  const row = await getAdminMessage(id);
  if (!row) notFound();
  const saved = savedMessages[textParam(query, "saved", 20)];

  return (
    <>
      <AdminPageHeader
        title={row.subject}
        description={`From ${row.name} · ${dateTime.format(row.submittedAt)} WAT`}
        backHref="/admin/messages"
        backLabel="All messages"
      >
        <StatusBadge tone={MESSAGE_STATUS_TONE[row.status]}>{MESSAGE_STATUS_LABELS[row.status]}</StatusBadge>
        <div className="flex flex-wrap gap-2">
          {row.status === "NEW" ? (
            <ActionFormButton
              action={markMessageRead}
              fields={{ id: row.id }}
              label="Mark as read"
              pendingLabel="Saving…"
              variant="primary"
              icon={<CheckCheck aria-hidden />}
            />
          ) : null}
          {row.status !== "ARCHIVED" ? (
            <ActionFormButton
              action={archiveMessage}
              fields={{ id: row.id }}
              label="Archive"
              pendingLabel="Archiving…"
              icon={<Archive aria-hidden />}
            />
          ) : (
            <ActionFormButton
              action={restoreMessage}
              fields={{ id: row.id }}
              label="Return to inbox"
              pendingLabel="Restoring…"
              icon={<RotateCcw aria-hidden />}
            />
          )}
          {user.role === "SUPER_ADMIN" ? (
            <ActionFormButton
              action={deleteMessage}
              fields={{ id: row.id }}
              label="Delete"
              pendingLabel="Deleting…"
              confirm="Delete this message permanently? This cannot be undone."
              variant="ghost"
              icon={<Trash2 aria-hidden />}
            />
          ) : null}
        </div>
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="rounded-lg border bg-white p-6">
          <div className="flex flex-wrap gap-2">
            <StatusBadge tone={MESSAGE_STATUS_TONE[row.status]}>{MESSAGE_STATUS_LABELS[row.status]}</StatusBadge>
            <StatusBadge tone="info">{MESSAGE_REASON_LABELS[row.reason]}</StatusBadge>
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-kingdom">{row.subject}</h2>
          <p className="mt-4 leading-relaxed whitespace-pre-line text-charcoal">{row.message}</p>
        </section>

        <aside className="space-y-5">
          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Sender</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-stone">Name</dt>
                <dd className="font-medium text-charcoal">{row.name}</dd>
              </div>
              <div>
                <dt className="text-stone">Email</dt>
                <dd>
                  <a href={`mailto:${row.email}`} className="break-all text-royal hover:underline">
                    {row.email}
                  </a>
                </dd>
              </div>
              {row.phone ? (
                <div>
                  <dt className="text-stone">Phone / WhatsApp</dt>
                  <dd>
                    <a href={`tel:${row.phone}`} className="text-royal hover:underline">
                      {row.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-stone">Privacy acknowledged</dt>
                <dd className="text-charcoal">
                  {row.privacyAcceptedAt ? `${dateTime.format(row.privacyAcceptedAt)} WAT` : "Not recorded"}
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${row.email}?subject=${encodeURIComponent(`Re: ${row.subject}`)}`}
                className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-4 py-2 text-sm font-semibold text-royal hover:bg-royal-100/60"
              >
                <Mail className="size-4" aria-hidden /> Reply by email
              </a>
              {row.phone ? (
                <a
                  href={`tel:${row.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-4 py-2 text-sm font-semibold text-royal hover:bg-royal-100/60"
                >
                  <Phone className="size-4" aria-hidden /> Call
                </a>
              ) : null}
            </div>
          </section>

          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-kingdom">Internal note</h2>
            <p className="mt-1 mb-4 text-sm text-stone">Visible to administrators only.</p>
            <AdminResourceForm
              action={saveMessageNotes}
              fields={[
                {
                  name: "notes",
                  label: "Note",
                  type: "textarea",
                  rows: 5,
                  full: true,
                  defaultValue: row.notes,
                  hint: "Record what was done, or who is following up.",
                },
              ]}
              submitLabel="Save note"
              hidden={{ id: row.id }}
            />
          </section>
        </aside>
      </div>

      <p className="mt-6 text-sm text-stone">
        <Link href="/admin/messages" className="text-royal hover:underline">
          Back to contact messages
        </Link>
      </p>
    </>
  );
}
