"use server";

import { createHash } from "node:crypto";
import { contactSchema, type ContactFormState } from "@/schemas/public/contact";
import { fieldErrors } from "@/lib/form-state";
import { contactPage } from "@/content/site";
import { db } from "@/server/db/client";
import { clientIp } from "@/server/request";
import { rateLimit } from "@/server/rate-limit";

const HOUR = 60 * 60 * 1000;

function emailKey(email: string) {
  return createHash("sha256").update(email).digest("hex").slice(0, 32);
}

/**
 * Public contact form. Stores the message for the admin inbox; no PII is
 * written to logs and the confirmation text comes from the content guide.
 */
export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: contactPage.confirmation };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    reason: formData.get("reason"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    privacy: formData.get("privacy"),
    company: formData.get("company") ?? undefined,
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors(parsed.error.issues) };
  }

  const ip = await clientIp();
  const limits = await Promise.all([
    rateLimit(`contact:ip:${ip}`, 8, HOUR),
    rateLimit(`contact:email:${emailKey(parsed.data.email)}`, 4, HOUR),
  ]);
  if (limits.some((l) => !l.ok)) {
    return {
      status: "error",
      message: "Too many messages from this connection. Please try again later.",
    };
  }

  try {
    await db.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        reason: parsed.data.reason,
        subject: parsed.data.subject,
        message: parsed.data.message,
        privacyAcceptedAt: new Date(),
      },
    });
    return { status: "success", message: contactPage.confirmation };
  } catch {
    console.error("Contact form failed: unexpected server error.");
    return {
      status: "error",
      message: "We could not send your message. Please try again in a moment, or call the ministry.",
    };
  }
}
