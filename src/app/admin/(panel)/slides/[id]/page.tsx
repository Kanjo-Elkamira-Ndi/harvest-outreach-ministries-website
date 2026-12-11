import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminSlide, getSlideEventOptions } from "@/server/queries/admin/slides";
import { deleteSlide, setSlideStatus, updateSlide } from "@/server/actions/admin/slides";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminResourceForm } from "@/components/admin/admin-resource-form";
import { ActionFormButton } from "@/components/admin/action-form-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { FormAlert } from "@/components/forms/form-alert";
import { PUBLISH_STATUS_LABELS, PUBLISH_STATUS_TONE } from "@/config/admin-labels";
import { textParam } from "@/lib/search-params";
import { slideFields } from "../slide-form-fields";

export const metadata = { title: "Edit slide" };

const savedMessages: Record<string, string> = {
  created: "The slide was created.",
  updated: "Your changes were saved.",
};

export default function EditSlidePage({ params, searchParams }: PageProps<"/admin/slides/[id]">) {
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
  params: PageProps<"/admin/slides/[id]">["params"];
  searchParams: PageProps<"/admin/slides/[id]">["searchParams"];
}) {
  const { allowed } = await authorizeAdminModule("slides");
  if (!allowed) return <AccessDenied area="carousel slides" />;

  const { id } = await params;
  const query = await searchParams;
  const [row, events] = await Promise.all([getAdminSlide(id), getSlideEventOptions()]);
  if (!row) notFound();
  const saved = savedMessages[textParam(query, "saved", 20)];

  return (
    <>
      <AdminPageHeader
        title={row.headline}
        description="Update the copy, photography and scheduling for this slide."
        backHref="/admin/slides"
        backLabel="All slides"
      >
        <StatusBadge tone={PUBLISH_STATUS_TONE[row.status]}>{PUBLISH_STATUS_LABELS[row.status]}</StatusBadge>
        <ActionFormButton
          action={setSlideStatus}
          fields={{ id: row.id, status: row.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }}
          label={row.status === "ACTIVE" ? "Hide slide" : "Show slide"}
          pendingLabel="Saving…"
        />
      </AdminPageHeader>

      {saved ? <FormAlert tone="success">{saved}</FormAlert> : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <AdminResourceForm
            action={updateSlide}
            fields={slideFields({ slide: row, events })}
            submitLabel="Save changes"
            cancelHref="/admin/slides"
            hidden={{ id: row.id }}
          />
        </div>

        <aside className="space-y-5">
          <section className="rounded-lg border bg-white p-4">
            <h2 className="mb-3 font-display text-lg font-semibold text-kingdom">Preview</h2>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-kingdom">
              <Image
                src={row.imageDesktopUrl}
                alt={row.imageAlt}
                fill
                unoptimized
                sizes="(min-width: 1280px) 20rem, 100vw"
                className="object-cover"
                style={{ objectPosition: row.imagePosition ?? undefined }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kingdom/90 via-kingdom/35 to-kingdom/5" />
              <div className="absolute inset-x-4 bottom-4 text-white">
                {row.eyebrow ? <p className="text-xs font-semibold text-gold">{row.eyebrow}</p> : null}
                <p className="mt-1 font-display text-2xl leading-tight font-semibold">{row.headline}</p>
                <p className="mt-2 line-clamp-3 text-sm text-white/80">{row.subtext}</p>
                <span className="mt-3 inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold text-kingdom">
                  {row.ctaLabel}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-destructive/20 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-destructive">Delete slide</h2>
            <p className="mt-1 text-sm text-stone">This cannot be undone. Hiding the slide keeps it for later.</p>
            <div className="mt-4">
              <ActionFormButton
                action={deleteSlide}
                fields={{ id: row.id }}
                label="Delete slide"
                pendingLabel="Deleting…"
                confirm={`Delete “${row.headline}”?`}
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
