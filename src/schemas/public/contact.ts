import { z } from "zod";
import { emailSchema, honeypotSchema, optionalPhoneSchema, privacySchema } from "./shared";

/** Public contact form (content guide §9, SRS FR-27 – FR-30). */

export const messageReasonSchema = z.enum(
  [
    "GENERAL_ENQUIRY",
    "PRAYER_REQUEST",
    "BRANCH_INFORMATION",
    "EVENTS",
    "CHARITY",
    "TESTIMONY",
    "OTHER",
  ],
  { error: "Choose a reason for your message." },
);

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(120, "That name is too long."),
  email: emailSchema,
  phone: optionalPhoneSchema,
  reason: messageReasonSchema,
  subject: z
    .string()
    .trim()
    .min(3, "Add a short subject.")
    .max(200, "That subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so we can help.")
    .max(5000, "Please keep your message under 5,000 characters."),
  privacy: privacySchema,
  company: honeypotSchema,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** Client-side shape (a checkbox is a boolean before it becomes FormData). */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(120, "That name is too long."),
  email: emailSchema,
  phone: optionalPhoneSchema,
  reason: messageReasonSchema,
  subject: z
    .string()
    .trim()
    .min(3, "Add a short subject.")
    .max(200, "That subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so we can help.")
    .max(5000, "Please keep your message under 5,000 characters."),
  privacy: z.boolean().refine((value) => value, {
    message: "Please confirm that you agree to the privacy notice.",
  }),
});
export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const CONTACT_FIELDS: ContactField[] = [
  "name",
  "email",
  "phone",
  "reason",
  "subject",
  "message",
  "privacy",
];

export type ContactFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};
