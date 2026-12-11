import { z } from "zod";

/** Shared building blocks for the admin forms. */

export const requiredText = (label: string, max: number, min = 1) =>
  z
    .string()
    .trim()
    .min(min, min === 1 ? `${label} is required.` : `${label} must be at least ${min} characters.`)
    .max(max, `${label} is too long.`);

export const optionalText = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max} characters.`).optional();

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DATETIME_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function validDate(value: Date) {
  return !Number.isNaN(value.getTime());
}

/** Date-only input (Postgres DATE columns are UTC midnight). */
export const dateInput = z
  .string()
  .regex(DATE_RE, "Choose a valid date.")
  .transform((value) => new Date(`${value}T00:00:00.000Z`))
  .refine(validDate, "Choose a valid date.");

export const optionalDateInput = z
  .string()
  .optional()
  .transform((value) => (value ? new Date(`${value}T00:00:00.000Z`) : null))
  .refine((value) => value === null || validDate(value), "Choose a valid date.");

/** datetime-local input, interpreted in the church timezone (Africa/Douala, UTC+1). */
export const dateTimeInput = z
  .string()
  .regex(DATETIME_RE, "Choose a valid date and time.")
  .transform((value) => new Date(`${value}:00+01:00`))
  .refine(validDate, "Choose a valid date and time.");

export const optionalDateTimeInput = z
  .string()
  .optional()
  .transform((value) => (value ? new Date(`${value}:00+01:00`) : null))
  .refine((value) => value === null || validDate(value), "Choose a valid date and time.");

/** Optional positive integer (empty input becomes undefined). */
export const optionalPositiveInt = z.coerce.number().int().positive("Enter a positive number.").optional();

/** Display order: any integer, defaults to 0. */
export const orderInput = z.coerce.number().int().min(0).max(10_000).default(0);

export const timeInput = z.string().regex(TIME_RE, "Use a 24-hour time, e.g. 09:30.");

export const optionalTimeInput = z
  .string()
  .optional()
  .refine((value) => !value || TIME_RE.test(value), "Use a 24-hour time, e.g. 09:30.");

export const slugInput = z
  .string()
  .trim()
  .max(140, "That slug is too long.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lower-case letters, numbers and hyphens only.")
  .optional();

/** Accepts a local /media path or an absolute http(s) URL. */
export const imagePathInput = z
  .string()
  .trim()
  .min(1, "Choose an image.")
  .max(500, "That path is too long.")
  .refine(
    (value) => value.startsWith("/") || /^https?:\/\//.test(value),
    "Use a path beginning with / or a full https:// URL.",
  );

export const optionalImagePathInput = z
  .string()
  .trim()
  .max(500, "That path is too long.")
  .optional()
  .refine(
    (value) => !value || value.startsWith("/") || /^https?:\/\//.test(value),
    "Use a path beginning with / or a full https:// URL.",
  );

/** A link may be an on-site path or an absolute http(s) URL. */
export const linkInput = z
  .string()
  .trim()
  .min(1, "Add a link.")
  .max(500, "That link is too long.")
  .refine(
    (value) => value.startsWith("/") || /^https?:\/\//.test(value),
    "Use a path beginning with / or a full https:// URL.",
  );
