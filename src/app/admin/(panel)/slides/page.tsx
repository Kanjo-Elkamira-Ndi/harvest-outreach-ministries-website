import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUp, Pencil, Plus } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminSlides } from "@/server/queries/admin/slides";
import { moveSlide, setSlideStatus } from "@/server/actions/admin/slides";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { PUBLISH_STATUS_LABELS, PUBLISH_STATUS_TONE } from "@/config/admin-labels";

export const metadata = { title: "Carousel slides" };

export default function SlidesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("slides");
  if (!allowed) return <AccessDenied area="carousel slides" />;
  const rows = await getAdminSlides();

  return (
    <>
      <AdminPageHeader
        title="Carousel slides"
        description="The homepage carousel, in display order. Slides can be scheduled and linked to an event."
      >
        <Button asChild>
          <Link href="/admin/slides/new">
            <Plus aria-hidden /> New slide
          </Link>
        </Button>
      </AdminPageHeader>

      {rows.length === 0 ? (
        <EmptyState title="No slides yet" description="Add the first image and message for the homepage carousel.">
          <Button asChild size="sm">
            <Link href="/admin/slides/new">Create a slide</Link>
          </Button>
        </EmptyState>
      ) : (
        <AdminTable
          caption="Carousel slides"
          columns={[
            { label: "Order" },
            { label: "Slide" },
            { label: "Schedule" },
            { label: "Status" },
            { label: "Actions", className: "text-right" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4 font-display text-xl font-semibold text-kingdom tabular-nums">
                {row.displayOrder}
              </td>
              <td className="px-4 py-4">
                <div className="flex items-start gap-3">
                  <Image
                    src={row.imageDesktopUrl}
                    alt=""
                    width={160}
                    height={90}
                    unoptimized
                    className="h-16 w-28 shrink-0 rounded border border-hairline object-cover"
                  />
                  <div className="min-w-0">
                    <Link href={`/admin/slides/${row.id}`} className="font-semibold text-kingdom hover:text-royal">
                      {row.headline}
                    </Link>
                    {row.eyebrow ? <p className="text-xs text-royal">{row.eyebrow}</p> : null}
                    <p className="mt-1 line-clamp-2 text-sm text-stone">{row.subtext}</p>
                    {row.event ? <p className="mt-1 text-xs text-stone">Linked to {row.event.title}</p> : null}
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 text-sm text-stone">
                {row.startsAt ? <p>From {row.startsAt.toISOString().slice(0, 10)}</p> : <p>Always</p>}
                {row.endsAt ? <p>Until {row.endsAt.toISOString().slice(0, 10)}</p> : null}
              </td>
              <td className="px-4 py-4">
                <StatusBadge tone={PUBLISH_STATUS_TONE[row.status]}>{PUBLISH_STATUS_LABELS[row.status]}</StatusBadge>
              </td>
              <td className="px-4 py-4">
                <div className="flex flex-wrap items-start justify-end gap-1">
                  <ActionFormButton
                    action={moveSlide}
                    fields={{ id: row.id, direction: "up" }}
                    label="Move up"
                    pendingLabel="Moving…"
                    size="icon-sm"
                    variant="ghost"
                    icon={<ArrowUp aria-hidden />}
                  />
                  <ActionFormButton
                    action={moveSlide}
                    fields={{ id: row.id, direction: "down" }}
                    label="Move down"
                    pendingLabel="Moving…"
                    size="icon-sm"
                    variant="ghost"
                    icon={<ArrowDown aria-hidden />}
                  />
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${row.headline}`}>
                    <Link href={`/admin/slides/${row.id}`}>
                      <Pencil aria-hidden />
                    </Link>
                  </Button>
                  <ActionFormButton
                    action={setSlideStatus}
                    fields={{ id: row.id, status: row.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }}
                    label={row.status === "ACTIVE" ? "Hide" : "Show"}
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
    <div aria-busy="true" aria-label="Loading slides">
      <div className="mb-8 h-14 w-80 animate-pulse rounded bg-white" />
      <div className="h-96 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
