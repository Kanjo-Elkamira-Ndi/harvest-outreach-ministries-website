"use server";

import { redirect } from "next/navigation";
import { db } from "@/server/db/client";
import { requireRole } from "@/server/auth/dal";
import { requireAdminModule } from "@/server/auth/modules";
import { fieldErrors, type ActionState, type FormState } from "@/lib/form-state";
import { str } from "@/lib/form-data";
import { messageNotesSchema } from "@/schemas/admin/message";

function backToList(): never {
  redirect("/admin/messages?updated=1");
}

export async function markMessageRead(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("messages");
  const id = str(formData.get("id"));
  const row = await db.contactMessage.findUnique({
    where: { id },
    select: { id: true, status: true, readAt: true },
  });
  if (!row) return { status: "error", message: "That message no longer exists." };
  if (row.status !== "NEW") return { status: "success", message: "Already read." };
  await db.contactMessage.update({
    where: { id },
    data: { status: "READ", readAt: row.readAt ?? new Date(), archivedAt: null },
  });
  redirect(`/admin/messages/${id}?saved=read`);
}

export async function archiveMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("messages");
  const id = str(formData.get("id"));
  const updated = await db.contactMessage.updateMany({
    where: { id },
    data: { status: "ARCHIVED", archivedAt: new Date(), readAt: new Date() },
  });
  if (updated.count === 0) return { status: "error", message: "That message no longer exists." };
  backToList();
}

export async function restoreMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("messages");
  const id = str(formData.get("id"));
  const row = await db.contactMessage.findUnique({
    where: { id },
    select: { id: true, readAt: true },
  });
  if (!row) return { status: "error", message: "That message no longer exists." };
  await db.contactMessage.update({
    where: { id },
    data: { status: row.readAt ? "READ" : "NEW", archivedAt: null },
  });
  redirect(`/admin/messages/${id}?saved=restored`);
}

export async function saveMessageNotes(
  _prev: FormState<"notes">,
  formData: FormData,
): Promise<FormState<"notes">> {
  await requireAdminModule("messages");
  const parsed = messageNotesSchema.safeParse({
    id: str(formData.get("id")),
    notes: str(formData.get("notes")) || undefined,
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<"notes">(parsed.error.issues) };
  }
  await db.contactMessage.update({
    where: { id: parsed.data.id },
    data: { notes: parsed.data.notes ?? null },
  });
  redirect(`/admin/messages/${parsed.data.id}?saved=notes`);
}

/** Permanent deletion is restricted to super administrators. */
export async function deleteMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("messages");
  const id = str(formData.get("id"));
  const row = await db.contactMessage.findUnique({ where: { id }, select: { id: true } });
  if (!row) return { status: "error", message: "That message no longer exists." };
  // requireAdminModule includes ADMIN; deletion requires the top role.
  await requireRole(["SUPER_ADMIN"]);
  await db.contactMessage.delete({ where: { id } });
  backToList();
}
