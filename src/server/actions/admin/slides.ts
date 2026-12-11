"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";
import { CacheTags } from "@/server/cache-tags";
import { fieldErrors, type ActionState, type FormState } from "@/lib/form-state";
import { optStr, str } from "@/lib/form-data";
import { slideSchema, type SlideField } from "@/schemas/admin/slide";

function raw(formData: FormData) {
  return {
    headline: str(formData.get("headline")),
    eyebrow: optStr(formData.get("eyebrow")),
    subtext: str(formData.get("subtext")),
    imageDesktopUrl: str(formData.get("imageDesktopUrl")),
    imageMobileUrl: str(formData.get("imageMobileUrl")),
    imageAlt: str(formData.get("imageAlt")),
    imagePosition: optStr(formData.get("imagePosition")),
    ctaLabel: str(formData.get("ctaLabel")),
    ctaLink: str(formData.get("ctaLink")),
    displayOrder: str(formData.get("displayOrder")) || "0",
    startsAt: optStr(formData.get("startsAt")),
    endsAt: optStr(formData.get("endsAt")),
    status: str(formData.get("status")),
    eventId: optStr(formData.get("eventId")),
  };
}

function touch() {
  updateTag(CacheTags.slides);
}

async function nextOrder() {
  const last = await db.carouselSlide.aggregate({ _max: { displayOrder: true } });
  return (last._max.displayOrder ?? -1) + 1;
}

export async function createSlide(
  _prev: FormState<SlideField>,
  formData: FormData,
): Promise<FormState<SlideField>> {
  await requireAdminModule("slides");
  const parsed = slideSchema.safeParse(raw(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<SlideField>(parsed.error.issues) };
  }
  const created = await db.carouselSlide.create({
    data: {
      headline: parsed.data.headline,
      eyebrow: parsed.data.eyebrow ?? null,
      subtext: parsed.data.subtext,
      imageDesktopUrl: parsed.data.imageDesktopUrl,
      imageMobileUrl: parsed.data.imageMobileUrl,
      imageAlt: parsed.data.imageAlt,
      imagePosition: parsed.data.imagePosition ?? null,
      ctaLabel: parsed.data.ctaLabel,
      ctaLink: parsed.data.ctaLink,
      displayOrder: parsed.data.displayOrder || (await nextOrder()),
      startsAt: parsed.data.startsAt,
      endsAt: parsed.data.endsAt,
      status: parsed.data.status,
      eventId: parsed.data.eventId ?? null,
    },
    select: { id: true },
  });
  touch();
  redirect(`/admin/slides/${created.id}?saved=created`);
}

export async function updateSlide(
  _prev: FormState<SlideField>,
  formData: FormData,
): Promise<FormState<SlideField>> {
  await requireAdminModule("slides");
  const id = str(formData.get("id"));
  const existing = await db.carouselSlide.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return { status: "error", message: "That slide no longer exists." };

  const parsed = slideSchema.safeParse(raw(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<SlideField>(parsed.error.issues) };
  }
  await db.carouselSlide.update({
    where: { id },
    data: {
      headline: parsed.data.headline,
      eyebrow: parsed.data.eyebrow ?? null,
      subtext: parsed.data.subtext,
      imageDesktopUrl: parsed.data.imageDesktopUrl,
      imageMobileUrl: parsed.data.imageMobileUrl,
      imageAlt: parsed.data.imageAlt,
      imagePosition: parsed.data.imagePosition ?? null,
      ctaLabel: parsed.data.ctaLabel,
      ctaLink: parsed.data.ctaLink,
      displayOrder: parsed.data.displayOrder,
      startsAt: parsed.data.startsAt,
      endsAt: parsed.data.endsAt,
      status: parsed.data.status,
      eventId: parsed.data.eventId ?? null,
    },
  });
  touch();
  redirect(`/admin/slides/${id}?saved=updated`);
}

export async function setSlideStatus(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("slides");
  const id = str(formData.get("id"));
  const status = str(formData.get("status"));
  if (status !== "ACTIVE" && status !== "INACTIVE") {
    return { status: "error", message: "Choose a valid status." };
  }
  const updated = await db.carouselSlide.updateMany({ where: { id }, data: { status } });
  if (updated.count === 0) return { status: "error", message: "That slide no longer exists." };
  touch();
  redirect("/admin/slides?updated=status");
}

export async function moveSlide(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("slides");
  const id = str(formData.get("id"));
  const direction = str(formData.get("direction")) === "up" ? "up" : "down";
  const current = await db.carouselSlide.findUnique({
    where: { id },
    select: { id: true, displayOrder: true },
  });
  if (!current) return { status: "error", message: "That slide no longer exists." };

  const neighbour = await db.carouselSlide.findFirst({
    where:
      direction === "up"
        ? { displayOrder: { lt: current.displayOrder } }
        : { displayOrder: { gt: current.displayOrder } },
    orderBy: { displayOrder: direction === "up" ? "desc" : "asc" },
    select: { id: true, displayOrder: true },
  });
  if (!neighbour) return { status: "success", message: "Already at the edge." };

  await db.$transaction([
    db.carouselSlide.update({ where: { id: current.id }, data: { displayOrder: neighbour.displayOrder } }),
    db.carouselSlide.update({ where: { id: neighbour.id }, data: { displayOrder: current.displayOrder } }),
  ]);
  touch();
  redirect("/admin/slides?ordered=1");
}

export async function deleteSlide(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("slides");
  const id = str(formData.get("id"));
  const deleted = await db.carouselSlide.deleteMany({ where: { id } });
  if (deleted.count === 0) return { status: "error", message: "That slide no longer exists." };
  touch();
  redirect("/admin/slides?deleted=1");
}
