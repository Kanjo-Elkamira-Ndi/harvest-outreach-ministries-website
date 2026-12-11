import { Suspense } from "react";
import Link from "next/link";
import { Megaphone, Pencil, Plus } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminAnnouncements } from "@/server/queries/admin/announcements";
import { setAnnouncementStatus } from "@/server/actions/admin/announcements";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { PUBLISH_STATUS_LABELS, PUBLISH_STATUS_TONE } from "@/config/admin-labels";

export const metadata = { title: "Announcements" };

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export default function AnnouncementsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("announcements");
  if (!allowed) return <AccessDenied area="announcements" />;
  const rows = await getAdminAnnouncements();

  return (
    <>
      <AdminPageHeader
        title="Announcements"
        description="Short notices for the homepage, including the optional announcement banner."
      >
        <Button asChild>
          <Link href="/admin/announcements/new">
            <Plus aria-hidden /> New announcement
          </Link>
        </Button>
      </AdminPageHeader>

      {rows.length === 0 ? (
        <EmptyState title="No announcements yet" description="Create a notice for the homepage or a seasonal banner.">
          <Button asChild size="sm">
            <Link href="/admin/announcements/new">Create an announcement</Link>
          </Button>
        </EmptyState>
      ) : (
        <AdminTable
          caption="Announcements"
          columns={[
            { label: "Announcement" },
            { label: "Banner" },
            { label: "Publish" },
            { label: "Expires" },
            { label: "Status" },
            { label: "Actions", className: "text-right" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="max-w-md px-4 py-4">
                <Link href={`/admin/announcements/${row.id}`} className="font-semibold text-kingdom hover:text-royal">
                  {row.title}
                </Link>
                <p className="mt-1 line-clamp-2 text-sm text-stone">{row.content}</p>
                {row.linkUrl ? <p className="mt-1 text-xs text-royal">{row.linkLabel ?? row.linkUrl}</p> : null}
              </td>
              <td className="px-4 py-4">
                {row.showAsBanner ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-royal">
                    <Megaphone className="size-4" aria-hidden /> Banner
                  </span>
                ) : (
                  <span className="text-sm text-stone">—</span>
                )}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-stone">{dateTime.format(row.publishDate)}</td>
              <td className="px-4 py-4 whitespace-nowrap text-stone">
                {row.expiresAt ? dateTime.format(row.expiresAt) : "—"}
              </td>
              <td className="px-4 py-4">
                <StatusBadge tone={PUBLISH_STATUS_TONE[row.status]}>{PUBLISH_STATUS_LABELS[row.status]}</StatusBadge>
              </td>
              <td className="px-4 py-4">
                <div className="flex flex-wrap items-start justify-end gap-1">
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${row.title}`}>
                    <Link href={`/admin/announcements/${row.id}`}>
                      <Pencil aria-hidden />
                    </Link>
                  </Button>
                  <ActionFormButton
                    action={setAnnouncementStatus}
                    fields={{ id: row.id, status: row.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }}
                    label={row.status === "ACTIVE" ? "Deactivate" : "Activate"}
                    pendingLabel="Saving…"
                    size="sm"
                    variant="ghost"
                  />
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading announcements">
      <div className="mb-8 h-14 w-80 animate-pulse rounded bg-white" />
      <div className="h-96 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
