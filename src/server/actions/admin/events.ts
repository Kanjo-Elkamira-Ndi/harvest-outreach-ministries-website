"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";
import { CacheTags } from "@/server/cache-tags";
import { fieldErrors, type ActionState, type FormState } from "@/lib/form-state";
import { bool, optInt, optStr, str } from "@/lib/form-data";
import { uniqueSlug } from "@/lib/slug";
import { eventSchema, type EventField } from "@/schemas/admin/event";
import type { EventKind, EventStatus } from "@/generated/prisma/enums";

function rawEvent(formData: FormData) {
  return {
    title: str(formData.get("title")),
    titleFr: optStr(formData.get("titleFr")),
    slug: optStr(formData.get("slug")),
    theme: optStr(formData.get("theme")),
    themeFr: optStr(formData.get("themeFr")),
    summary: str(formData.get("summary")),
    description: str(formData.get("description")),
    kind: str(formData.get("kind")) as EventKind,
    startDate: str(formData.get("startDate")),
    endDate: optStr(formData.get("endDate")),
    timeLabel: optStr(formData.get("timeLabel")),
    venue: optStr(formData.get("venue")),
    speakers: optStr(formData.get("speakers")),
    imageUrl: optStr(formData.get("imageUrl")),
    imageAlt: optStr(formData.get("imageAlt")),
    status: str(formData.get("status")) as EventStatus,
    isFeatured: bool(formData.get("isFeatured")),
    registrationOpen: bool(formData.get("registrationOpen")),
    displayOrder: str(formData.get("displayOrder")) || "0",
    parentId: optStr(formData.get("parentId")),
    capacity: optInt(formData.get("capacity")),
    registrationClosesAt: optStr(formData.get("registrationClosesAt")),
  };
}

async function slugIsFree(candidate: string, excludeId?: string) {
  const existing = await db.event.findUnique({ where: { slug: candidate }, select: { id: true } });
  return !existing || existing.id === excludeId;
}

async function validateParent(parentId: string | undefined, selfId?: string) {
  if (!parentId) return null;
  if (parentId === selfId) return "An event cannot be its own parent.";
  const parent = await db.event.findUnique({ where: { id: parentId }, select: { id: true, parentId: true } });
  if (!parent) return "That parent event no longer exists.";
  if (parent.parentId) return "Choose a top-level event as the parent.";
  return null;
}

function touchEvents() {
  updateTag(CacheTags.events);
  // Slides linked to an event expire when the event changes status or dates.
  updateTag(CacheTags.slides);
}

export async function createEvent(
  _prev: FormState<EventField>,
  formData: FormData,
): Promise<FormState<EventField>> {
  const user = await requireAdminModule("events");
  const parsed = eventSchema.safeParse(rawEvent(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<EventField>(parsed.error.issues) };
  }

  const parentError = await validateParent(parsed.data.parentId);
  if (parentError) return { status: "error", fieldErrors: { parentId: parentError } };

  const slug = parsed.data.slug ?? (await uniqueSlug(parsed.data.title, (candidate) => slugIsFree(candidate)));
  if (!(await slugIsFree(slug))) {
    return { status: "error", fieldErrors: { slug: "That slug is already used by another event." } };
  }

  const event = await db.event.create({
    data: {
      title: parsed.data.title,
      titleFr: parsed.data.titleFr ?? null,
      slug,
      theme: parsed.data.theme ?? null,
      themeFr: parsed.data.themeFr ?? null,
      summary: parsed.data.summary,
      description: parsed.data.description,
      kind: parsed.data.kind,
      startDate: parsed.data.startDate,
      endDate: parsed.data.endDate,
      timeLabel: parsed.data.timeLabel ?? null,
      venue: parsed.data.venue ?? null,
      speakers: parsed.data.speakers ?? null,
      imageUrl: parsed.data.imageUrl ?? null,
      imageAlt: parsed.data.imageAlt ?? null,
      status: parsed.data.status,
      isFeatured: parsed.data.isFeatured,
      registrationOpen: parsed.data.registrationOpen,
      displayOrder: parsed.data.displayOrder,
      parentId: parsed.data.parentId ?? null,
      capacity: parsed.data.capacity ?? null,
      registrationClosesAt: parsed.data.registrationClosesAt,
      createdById: user.id,
    },
    select: { id: true },
  });

  if (parsed.data.isFeatured) {
    await db.event.updateMany({
      where: { id: { not: event.id }, isFeatured: true },
      data: { isFeatured: false },
    });
  }

  touchEvents();
  redirect(`/admin/events/${event.id}?saved=created`);
}

export async function updateEvent(
  _prev: FormState<EventField>,
  formData: FormData,
): Promise<FormState<EventField>> {
  await requireAdminModule("events");
  const id = str(formData.get("id"));
  const existing = await db.event.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return { status: "error", message: "That event no longer exists." };

  const parsed = eventSchema.safeParse(rawEvent(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<EventField>(parsed.error.issues) };
  }

  const parentError = await validateParent(parsed.data.parentId, id);
  if (parentError) return { status: "error", fieldErrors: { parentId: parentError } };

  const slug = parsed.data.slug ?? (await uniqueSlug(parsed.data.title, (candidate) => slugIsFree(candidate, id)));
  if (!(await slugIsFree(slug, id))) {
    return { status: "error", fieldErrors: { slug: "That slug is already used by another event." } };
  }

  await db.event.update({
    where: { id },
    data: {
      title: parsed.data.title,
      titleFr: parsed.data.titleFr ?? null,
      slug,
      theme: parsed.data.theme ?? null,
      themeFr: parsed.data.themeFr ?? null,
      summary: parsed.data.summary,
      description: parsed.data.description,
      kind: parsed.data.kind,
      startDate: parsed.data.startDate,
      endDate: parsed.data.endDate,
      timeLabel: parsed.data.timeLabel ?? null,
      venue: parsed.data.venue ?? null,
      speakers: parsed.data.speakers ?? null,
      imageUrl: parsed.data.imageUrl ?? null,
      imageAlt: parsed.data.imageAlt ?? null,
      status: parsed.data.status,
      isFeatured: parsed.data.isFeatured,
      registrationOpen: parsed.data.registrationOpen,
      displayOrder: parsed.data.displayOrder,
      parentId: parsed.data.parentId ?? null,
      capacity: parsed.data.capacity ?? null,
      registrationClosesAt: parsed.data.registrationClosesAt,
    },
  });

  if (parsed.data.isFeatured) {
    await db.event.updateMany({
      where: { id: { not: id }, isFeatured: true },
      data: { isFeatured: false },
    });
  }

  touchEvents();
  redirect(`/admin/events/${id}?saved=updated`);
}

export async function setEventStatus(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdminModule("events");
  const id = str(formData.get("id"));
  const status = str(formData.get("status")) as EventStatus;
  if (!["DRAFT", "PUBLISHED", "COMPLETED"].includes(status)) {
    return { status: "error", message: "Choose a valid status." };
  }
  const updated = await db.event.updateMany({ where: { id }, data: { status } });
  if (updated.count === 0) return { status: "error", message: "That event no longer exists." };
  touchEvents();
  redirect(`/admin/events/${id}?saved=status`);
}

export async function deleteEvent(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdminModule("events");
  const id = str(formData.get("id"));
  const event = await db.event.findUnique({
    where: { id },
    select: { _count: { select: { registrations: true, programs: true } } },
  });
  if (!event) return { status: "error", message: "That event no longer exists." };
  if (event._count.registrations > 0) {
    return {
      status: "error",
      message: "This event has registrations. Unpublish or complete it instead of deleting it.",
    };
  }
  if (event._count.programs > 0) {
    return {
      status: "error",
      message: "This event has programmes. Detach or delete them before deleting the parent.",
    };
  }
  await db.event.delete({ where: { id } });
  touchEvents();
  redirect("/admin/events?deleted=1");
}

/** Reordering by one position; used by slides but kept here for events too. */
export async function moveEvent(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdminModule("events");
  const id = str(formData.get("id"));
  const direction = str(formData.get("direction"));
  const row = await db.event.findUnique({ where: { id }, select: { id: true, displayOrder: true } });
  if (!row) return { status: "error", message: "That event no longer exists." };
  const delta = direction === "up" ? -1 : 1;
  await db.event.update({ where: { id }, data: { displayOrder: Math.max(0, row.displayOrder + delta) } });
  touchEvents();
  redirect("/admin/events?ordered=1");
}
