import { z } from "zod";
import {
  imagePathInput,
  linkInput,
  optionalDateTimeInput,
  optionalText,
  orderInput,
  requiredText,
} from "./common";

export const slideSchema = z
  .object({
    headline: requiredText("Headline", 160, 2),
    eyebrow: optionalText(80),
    subtext: requiredText("Subtext", 320, 2),
    imageDesktopUrl: imagePathInput,
    imageMobileUrl: imagePathInput,
    imageAlt: requiredText("Image description", 200, 2),
    imagePosition: z
      .string()
      .optional()
      .refine(
        (value) => !value || /^\d{1,3}% \d{1,3}%$/.test(value),
        "Use a focal point such as 50% 40%.",
      ),
    ctaLabel: requiredText("Button label", 40, 1),
    ctaLink: linkInput,
    displayOrder: orderInput,
    startsAt: optionalDateTimeInput,
    endsAt: optionalDateTimeInput,
    status: z.enum(["ACTIVE", "INACTIVE"]),
    eventId: z.uuid("Choose a valid event.").optional(),
  })
  .superRefine((value, ctx) => {
    if (value.startsAt && value.endsAt && value.endsAt <= value.startsAt) {
      ctx.addIssue({
        code: "custom",
        path: ["endsAt"],
        message: "The end must be after the start.",
      });
    }
  });

export type SlideFormValues = z.infer<typeof slideSchema>;
export type SlideField = keyof SlideFormValues;
