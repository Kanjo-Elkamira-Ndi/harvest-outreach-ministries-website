import { z } from "zod";
import {
  optionalImagePathInput,
  optionalText,
  orderInput,
  requiredText,
  slugInput,
  timeInput,
  optionalTimeInput,
} from "./common";

export const branchStatusValues = ["ACTIVE", "COMING_SOON", "INACTIVE"] as const;
export const serviceTypeValues = ["MIDWEEK", "SUNDAY", "OTHER"] as const;
export const weekdayValues = [
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
] as const;

export const branchSchema = z.object({
  name: requiredText("Branch name", 160, 2),
  slug: slugInput,
  location: requiredText("Location", 200, 2),
  address: optionalText(300),
  city: requiredText("City", 120, 2),
  countryCode: z
    .string()
    .trim()
    .length(2, "Use the two-letter country code, e.g. CM.")
    .transform((value) => value.toUpperCase()),
  timezone: requiredText("Time zone", 64, 3),
  mapUrl: z
    .string()
    .optional()
    .refine(
      (value) => !value || value.startsWith("/") || /^https?:\/\//.test(value),
      "Use a path beginning with / or a full https:// URL.",
    ),
  contactPhone: optionalText(32),
  contactEmail: z
    .string()
    .optional()
    .refine(
      (value) => !value || z.email().safeParse(value).success,
      "Enter a valid email address.",
    ),
  description: optionalText(5_000),
  imageUrl: optionalImagePathInput,
  expectedLaunch: optionalText(80),
  isHeadquarters: z.boolean(),
  tagline: optionalText(160),
  establishedYear: z.coerce
    .number()
    .int()
    .min(1800)
    .max(2200)
    .optional(),
  status: z.enum(branchStatusValues),
  displayOrder: orderInput,
});

export type BranchFormValues = z.infer<typeof branchSchema>;
export type BranchField = keyof BranchFormValues;

export const serviceSchema = z
  .object({
    name: requiredText("Service name", 120, 2),
    type: z.enum(serviceTypeValues),
    dayOfWeek: z.enum(weekdayValues),
    startTime: timeInput,
    endTime: optionalTimeInput,
    displayOrder: orderInput,
  })
  .superRefine((value, ctx) => {
    // An end time earlier than the start time is a valid overnight service
    // (for example Cross over night service, 18:00 – 01:00).
    if (value.endTime && value.endTime === value.startTime) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "The end time must be different from the start time.",
      });
    }
  });

export type ServiceFormValues = z.infer<typeof serviceSchema>;
export type ServiceField = keyof ServiceFormValues;
