"use server";

import { redirect } from "next/navigation";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";
import { fieldErrors, type ActionState, type FormState } from "@/lib/form-state";
import { str } from "@/lib/form-data";
import { registrationNotesSchema } from "@/schemas/admin/registration";

export async function cancelRegistration(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminModule("registrations");
  const id = str(formData.get("id"));
  const row = await db.registration.findUnique({ where: { id }, select: { id: true, status: true } });
  if (!row) return { status: "error", message: "That registration no longer exists." };
  if (row.status === "CANCELLED") return { status: "success", message: "Already cancelled." };

  await db.registration.update({
    where: { id },
    data: { status: "CANCELLED", cancelledAt: new Date(), cancelledById: user.id },
  });
  redirect(`/admin/registrations/${id}?saved=cancelled`);
}

export async function restoreRegistration(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdminModule("registrations");
  const id = str(formData.get("id"));
  const row = await db.registration.findUnique({
    where: { id },
    select: { id: true, status: true, eventId: true },
  });
  if (!row) return { status: "error", message: "That registration no longer exists." };
  if (row.status === "CONFIRMED") return { status: "success", message: "Already confirmed." };

  const event = await db.event.findUnique({
    where: { id: row.eventId },
    select: { capacity: true, _count: { select: { registrations: { where: { status: "CONFIRMED" } } } } },
  });
  if (event?.capacity != null && event._count.registrations >= event.capacity) {
    return {
      status: "error",
      message: "The programme is full. Raise the capacity before restoring this registration.",
    };
  }

  await db.registration.update({
    where: { id },
    data: { status: "CONFIRMED", cancelledAt: null, cancelledById: null },
  });
  redirect(`/admin/registrations/${id}?saved=restored`);
}

export async function saveRegistrationNotes(
  _prev: FormState<"notes">,
  formData: FormData,
): Promise<FormState<"notes">> {
  await requireAdminModule("registrations");
  const parsed = registrationNotesSchema.safeParse({
    id: str(formData.get("id")),
    notes: str(formData.get("notes")) || undefined,
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<"notes">(parsed.error.issues) };
  }
  await db.registration.update({
    where: { id: parsed.data.id },
    data: { notes: parsed.data.notes ?? null },
  });
  redirect(`/admin/registrations/${parsed.data.id}?saved=notes`);
}
