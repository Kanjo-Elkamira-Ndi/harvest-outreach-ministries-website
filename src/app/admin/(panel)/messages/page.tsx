import { Suspense } from "react";
import Link from "next/link";
import { Eye, Inbox } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminMessages } from "@/server/queries/admin/messages";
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
  MESSAGE_REASON_LABELS,
  MESSAGE_REASONS,
  MESSAGE_STATUS_LABELS,
  MESSAGE_STATUS_TONE,
} from "@/config/admin-labels";
import { intParam, PAGE_SIZE, queryHref, textParam } from "@/lib/search-params";
import type { MessageReason, MessageStatus } from "@/generated/prisma/enums";

export const metadata = { title: "Contact messages" };

const statusValues = ["ALL", "NEW", "READ", "ARCHIVED"] as const;
const reasonValues = ["ALL", ...MESSAGE_REASONS.map((r) => r.value)] as const;

const submittedAt = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export default function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/messages">["searchParams"] }) {
  const { allowed } = await authorizeAdminModule("messages");
  if (!allowed) return <AccessDenied area="contact messages" />;

  const params = await searchParams;
  const q = textParam(params, "q");
  const statusParam = textParam(params, "status", 20).toUpperCase();
  const reasonParam = textParam(params, "reason", 32).toUpperCase();
  const status = (statusValues as readonly string[]).includes(statusParam)
    ? (statusParam as MessageStatus | "ALL")
    : "ALL";
  const reason = (reasonValues as readonly string[]).includes(reasonParam)
    ? (reasonParam as MessageReason | "ALL")
    : "ALL";
  const page = intParam(params, "page", { min: 1, max: 10_000, fallback: 1 });

  const { rows, total, unread, pageCount } = await getAdminMessages({ q, status, reason, page, pageSize: PAGE_SIZE });
  const filters = {
    q,
    status: status === "ALL" ? undefined : status,
    reason: reason === "ALL" ? undefined : reason,
  };

  return (
    <>
      <AdminPageHeader
        title="Contact messages"
        description="Enquiries, prayer requests and testimonies submitted through the public contact form."
      >
        <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-sm font-medium text-stone">
          <Inbox className="size-4 text-royal" aria-hidden /> {unread} new
        </span>
      </AdminPageHeader>

      <FilterBar action="/admin/messages" resetHref="/admin/messages">
        <FilterField label="Search">
          <Input name="q" defaultValue={q} placeholder="Name, email, subject or message" className="w-64" />
        </FilterField>
        <FilterField label="Status">
          <SelectInput name="status" defaultValue={status} className="w-40">
            {statusValues.map((value) => (
              <option key={value} value={value}>
                {value === "ALL" ? "All statuses" : MESSAGE_STATUS_LABELS[value]}
              </option>
            ))}
          </SelectInput>
        </FilterField>
        <FilterField label="Reason">
          <SelectInput name="reason" defaultValue={reason} className="w-52">
            {reasonValues.map((value) => (
              <option key={value} value={value}>
                {value === "ALL" ? "All reasons" : MESSAGE_REASON_LABELS[value]}
              </option>
            ))}
          </SelectInput>
        </FilterField>
      </FilterBar>

      <p className="mb-3 text-sm text-stone">
        {total} message{total === 1 ? "" : "s"}
        {q ? ` matching “${q}”` : ""}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          title={q || status !== "ALL" || reason !== "ALL" ? "No messages match" : "No messages yet"}
          description="Messages sent through the public contact form will appear here."
        />
      ) : (
        <AdminTable
          caption="Contact messages"
          columns={[
            { label: "From" },
            { label: "Subject" },
            { label: "Reason" },
            { label: "Received" },
            { label: "Status" },
            { label: "", className: "text-right" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4">
                <Link href={`/admin/messages/${row.id}`} className="font-semibold text-kingdom hover:text-royal">
                  {row.name}
                </Link>
                <p className="text-xs break-all text-stone">{row.email}</p>
              </td>
              <td className="max-w-72 px-4 py-4 text-charcoal">{row.subject}</td>
              <td className="px-4 py-4 text-stone">{MESSAGE_REASON_LABELS[row.reason]}</td>
              <td className="px-4 py-4 whitespace-nowrap text-stone">{submittedAt.format(row.submittedAt)}</td>
              <td className="px-4 py-4">
                <StatusBadge tone={MESSAGE_STATUS_TONE[row.status]}>{MESSAGE_STATUS_LABELS[row.status]}</StatusBadge>
              </td>
              <td className="px-4 py-4">
                <div className="flex justify-end">
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Open message from ${row.name}`}>
                    <Link href={`/admin/messages/${row.id}`}>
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
        hrefForPage={(value) => queryHref("/admin/messages", { ...filters, page: value })}
      />
    </>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading messages">
      <div className="mb-8 h-14 w-72 animate-pulse rounded bg-white" />
      <div className="mb-6 h-28 animate-pulse rounded-lg bg-white" />
      <div className="h-96 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
