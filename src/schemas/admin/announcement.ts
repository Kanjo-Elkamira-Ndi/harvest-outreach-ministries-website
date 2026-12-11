import { z } from "zod";
import {
  linkInput,
  optionalDateTimeInput,
  optionalText,
  requiredText,
} from "./common";

export const announcementSchema = z
  .object({
    title: requiredText("Title", 200, 2),
    content: requiredText("Content", 5_000, 2),
    linkLabel: optionalText(60),
    linkUrl: z
      .string()
      .optional()
      .refine(
        (value) => !value || value.startsWith("/") || /^https?:\/\//.test(value),
        "Use a path beginning with / or a full https:// URL.",
      ),
    showAsBanner: z.boolean(),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    publishDate: optionalDateTimeInput,
    expiresAt: optionalDateTimeInput,
  })
  .superRefine((value, ctx) => {
    if (value.expiresAt && value.publishDate && value.expiresAt <= value.publishDate) {
      ctx.addIssue({
        code: "custom",
        path: ["expiresAt"],
        message: "The expiry must be after the publish date.",
      });
    }
    if (value.linkUrl && !value.linkLabel) {
      ctx.addIssue({
        code: "custom",
        path: ["linkLabel"],
        message: "Add a label for the link.",
      });
    }
    if (value.linkLabel && !value.linkUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["linkUrl"],
        message: "Add the link destination.",
      });
    }
  });

export type AnnouncementFormValues = z.infer<typeof announcementSchema>;
export type AnnouncementField = keyof AnnouncementFormValues;
export { linkInput };
