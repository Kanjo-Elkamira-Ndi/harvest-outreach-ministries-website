import { z } from "zod";

/** Shared field rules for the two public forms. */

export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a phone number we can reach you on.")
  .max(32, "That phone number is too long.")
  .regex(/^\+?[0-9()[\] .-]{6,31}$/, "Enter a valid phone number, e.g. +237 6 00 00 00 00.");

export const optionalPhoneSchema = z
  .string()
  .trim()
  .max(32, "That phone number is too long.")
  .regex(/^$|^\+?[0-9()[\] .-]{6,31}$/, "Enter a valid phone number, e.g. +237 6 00 00 00 00.")
  .optional();

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email("Enter a valid email address."))
  .transform((value) => value.toLowerCase());

export const privacySchema = z.literal("on", {
  error: "Please confirm that you agree to the privacy notice.",
});

/** Hidden anti-spam field. Humans never see or fill it. */
export const honeypotSchema = z.string().max(0).optional();
