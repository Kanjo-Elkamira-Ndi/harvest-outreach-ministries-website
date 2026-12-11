import { z } from "zod";
import { emailSchema, honeypotSchema, phoneSchema, privacySchema } from "./shared";

/** Public event registration (SRS FR-15 – FR-25). */

export const attendanceTypeSchema = z.enum(["IN_PERSON", "ONLINE"], {
  error: "Choose how you will attend.",
});

export const registrationSchema = z.object({
  eventId: z.uuid("Choose a programme."),
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(120, "That name is too long."),
  email: emailSchema,
  phoneNumber: phoneSchema,
  attendanceType: attendanceTypeSchema,
  privacy: privacySchema,
  idempotencyKey: z.string().trim().min(8, "Reload the page and try again.").max(64),
  company: honeypotSchema,
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
export type RegistrationField = keyof RegistrationInput;

/** Client-side shape (a checkbox is a boolean before it becomes FormData). */
export const registrationFormSchema = z.object({
  eventId: z.uuid("Choose a programme."),
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(120, "That name is too long."),
  email: emailSchema,
  phoneNumber: phoneSchema,
  attendanceType: attendanceTypeSchema,
  privacy: z.boolean().refine((value) => value, {
    message: "Please confirm that you agree to the privacy notice.",
  }),
});
export type RegistrationFormValues = z.infer<typeof registrationFormSchema>;

export const REGISTRATION_FIELDS: RegistrationField[] = [
  "eventId",
  "fullName",
  "email",
  "phoneNumber",
  "attendanceType",
  "privacy",
];

export type RegistrationConfirmation = {
  referenceNumber: string;
  fullName: string;
  eventTitle: string;
  eventSlug: string;
  attendanceType: "IN_PERSON" | "ONLINE";
  registeredAt: string;
  alreadyRegistered?: boolean;
};

export type RegistrationFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Partial<Record<RegistrationField, string>>;
  confirmation?: RegistrationConfirmation;
};
