import { z } from "zod";
import {
  dateInput,
  optionalDateInput,
  optionalDateTimeInput,
  optionalImagePathInput,
  optionalPositiveInt,
  optionalText,
  orderInput,
  requiredText,
  slugInput,
} from "./common";

export const eventStatusValues = ["DRAFT", "PUBLISHED", "COMPLETED"] as const;
export const eventKindValues = ["CONFERENCE", "PRAYER", "TRAINING", "SERVICE", "OTHER"] as const;

export const eventSchema = z
  .object({
    title: requiredText("Title", 200, 2),
    titleFr: optionalText(200),
    slug: slugInput,
    theme: optionalText(200),
    themeFr: optionalText(200),
    summary: requiredText("Summary", 320, 10),
    description: requiredText("Description", 20_000, 20),
    kind: z.enum(eventKindValues),
    startDate: dateInput,
    endDate: optionalDateInput,
    timeLabel: optionalText(120),
    venue: optionalText(200),
    speakers: optionalText(5_000),
    imageUrl: optionalImagePathInput,
    imageAlt: optionalText(200),
    status: z.enum(eventStatusValues),
    isFeatured: z.boolean(),
    registrationOpen: z.boolean(),
    displayOrder: orderInput,
    parentId: z.uuid("Choose a valid parent event.").optional(),
    capacity: optionalPositiveInt,
    registrationClosesAt: optionalDateTimeInput,
  })
  .superRefine((value, ctx) => {
    if (value.endDate && value.endDate < value.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "The end date cannot be before the start date.",
      });
    }
    if (value.imageUrl && !value.imageAlt) {
      ctx.addIssue({
        code: "custom",
        path: ["imageAlt"],
        message: "Describe the image for screen readers.",
      });
    }
    // Self-parenting is checked in the action (the id is not in the form).
  });

export type EventFormValues = z.infer<typeof eventSchema>;
export type EventField = keyof EventFormValues;

export const eventNotesSchema = z.object({
  id: z.uuid(),
  notes: optionalText(2_000),
});
