"use server";

import { createHash } from "node:crypto";
import {
  registrationSchema,
  type RegistrationFormState,
} from "@/schemas/public/registration";
import { fieldErrors } from "@/lib/form-state";
import { clientIp } from "@/server/request";
import { rateLimit } from "@/server/rate-limit";
import {
  RegistrationError,
  registerForEvent,
} from "@/server/services/registration";

const HOUR = 60 * 60 * 1000;

function emailKey(email: string) {
  return createHash("sha256").update(email).digest("hex").slice(0, 32);
}

/**
 * Public registration action. Validates on the server, rate-limits by network
 * and by email, and returns a confirmation — or a friendly message when the
 * programme is closed, full or the person is already registered.
 */
export async function submitRegistration(
  _prev: RegistrationFormState,
  formData: FormData,
): Promise<RegistrationFormState> {
  // Anti-spam: a hidden field real people never fill. Pretend success so bots
  // do not learn the field is monitored, but create nothing.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: "Thank you. Your registration has been received." };
  }

  const parsed = registrationSchema.safeParse({
    eventId: formData.get("eventId"),
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phoneNumber: formData.get("phoneNumber"),
    attendanceType: formData.get("attendanceType"),
    privacy: formData.get("privacy"),
    idempotencyKey: formData.get("idempotencyKey"),
    company: formData.get("company") ?? undefined,
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors(parsed.error.issues) };
  }

  const ip = await clientIp();
  const limits = await Promise.all([
    rateLimit(`register:ip:${ip}`, 12, HOUR),
    rateLimit(`register:email:${emailKey(parsed.data.email)}`, 6, HOUR),
  ]);
  if (limits.some((l) => !l.ok)) {
    return {
      status: "error",
      message: "Too many registration attempts. Please wait a little while and try again.",
    };
  }

  try {
    const result = await registerForEvent({
      eventId: parsed.data.eventId,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phoneNumber: parsed.data.phoneNumber,
      attendanceType: parsed.data.attendanceType,
      idempotencyKey: parsed.data.idempotencyKey,
    });
    return {
      status: "success",
      message: result.alreadyRegistered
        ? "You were already registered for this programme. Here are your details."
        : "Your registration is confirmed.",
      confirmation: {
        referenceNumber: result.referenceNumber,
        fullName: result.fullName,
        eventTitle: result.eventTitle,
        eventSlug: result.eventSlug,
        attendanceType: result.attendanceType,
        registeredAt: result.registeredAt.toISOString(),
        alreadyRegistered: result.alreadyRegistered,
      },
    };
  } catch (error) {
    if (error instanceof RegistrationError) {
      if (error.code === "EVENT_NOT_FOUND" || error.code === "PARENT_EVENT") {
        return { status: "error", fieldErrors: { eventId: error.message } };
      }
      return { status: "error", message: error.message };
    }
    console.error("Registration failed: unexpected server error.");
    return {
      status: "error",
      message: "We could not save your registration. Please try again in a moment.",
    };
  }
}
