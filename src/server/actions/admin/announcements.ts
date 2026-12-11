"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";
import { CacheTags } from "@/server/cache-tags";
import { fieldErrors, type ActionState, type FormState } from "@/lib/form-state";
import { bool, optStr, str } from "@/lib/form-data";
import { announcementSchema, type AnnouncementField } from "@/schemas/admin/announcement";

function raw(formData: FormData) {
  return {
    title: str(formData.get("title")),
    content: str(formData.get("content")),
    linkLabel: optStr(formData.get("linkLabel")),
    linkUrl: optStr(formData.get("linkUrl")),
    showAsBanner: bool(formData.get("showAsBanner")),
    status: str(formData.get("status")),
    publishDate: optStr(formData.get("publishDate")),
    expiresAt: optStr(formData.get("expiresAt")),
  };
}

function touch() {
  updateTag(CacheTags.announcements);
}

/** Only one banner may be active on the homepage at a time. */
async function demoteOtherBanners(exceptId?: string) {
  await db.announcement.updateMany({
    where: { showAsBanner: true, ...(exceptId ? { id: { not: exceptId } } : {}) },
    data: { showAsBanner: false },
  });
}

export async function createAnnouncement(
  _prev: FormState<AnnouncementField>,
  formData: FormData,
): Promise<FormState<AnnouncementField>> {
  const user = await requireAdminModule("announcements");
  const parsed = announcementSchema.safeParse(raw(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<AnnouncementField>(parsed.error.issues) };
  }

  const created = await db.announcement.create({
    data: {
      title: parsed.data.title,
      content: parsed.data.content,
      linkLabel: parsed.data.linkLabel ?? null,
      linkUrl: parsed.data.linkUrl ?? null,
      showAsBanner: parsed.data.showAsBanner && parsed.data.status === "ACTIVE",
      status: parsed.data.status,
      publishDate: parsed.data.publishDate ?? new Date(),
      expiresAt: parsed.data.expiresAt,
      createdById: user.id,
    },
    select: { id: true, showAsBanner: true },
  });
  if (created.showAsBanner) await demoteOtherBanners(created.id);
  touch();
  redirect(`/admin/announcements/${created.id}?saved=created`);
}

export async function updateAnnouncement(
  _prev: FormState<AnnouncementField>,
  formData: FormData,
): Promise<FormState<AnnouncementField>> {
  await requireAdminModule("announcements");
  const id = str(formData.get("id"));
  const existing = await db.announcement.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return { status: "error", message: "That announcement no longer exists." };

  const parsed = announcementSchema.safeParse(raw(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<AnnouncementField>(parsed.error.issues) };
  }

  await db.announcement.update({
    where: { id },
    data: {
      title: parsed.data.title,
      content: parsed.data.content,
      linkLabel: parsed.data.linkLabel ?? null,
      linkUrl: parsed.data.linkUrl ?? null,
      showAsBanner: parsed.data.showAsBanner && parsed.data.status === "ACTIVE",
      status: parsed.data.status,
      publishDate: parsed.data.publishDate ?? new Date(),
      expiresAt: parsed.data.expiresAt,
    },
  });
  if (parsed.data.showAsBanner && parsed.data.status === "ACTIVE") await demoteOtherBanners(id);
  touch();
  redirect(`/admin/announcements/${id}?saved=updated`);
}

export async function setAnnouncementStatus(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdminModule("announcements");
  const id = str(formData.get("id"));
  const status = str(formData.get("status"));
  if (status !== "ACTIVE" && status !== "INACTIVE") {
    return { status: "error", message: "Choose a valid status." };
  }
  const updated = await db.announcement.updateMany({
    where: { id },
    data: { status, ...(status === "INACTIVE" ? { showAsBanner: false } : {}) },
  });
  if (updated.count === 0) return { status: "error", message: "That announcement no longer exists." };
  touch();
  redirect("/admin/announcements?updated=status");
}

export async function deleteAnnouncement(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdminModule("announcements");
  const id = str(formData.get("id"));
  const deleted = await db.announcement.deleteMany({ where: { id } });
  if (deleted.count === 0) return { status: "error", message: "That announcement no longer exists." };
  touch();
  redirect("/admin/announcements?deleted=1");
}
