import type { AdminFormField } from "@/components/admin/admin-resource-form";
import { PUBLISH_STATUS_LABELS } from "@/config/admin-labels";
import { toDateTimeLocal } from "@/lib/dates";

type Announcement = {
  title: string;
  content: string;
  linkLabel: string | null;
  linkUrl: string | null;
  showAsBanner: boolean;
  status: keyof typeof PUBLISH_STATUS_LABELS;
  publishDate: Date;
  expiresAt: Date | null;
};

export function announcementFields(announcement?: Announcement): AdminFormField[] {
  return [
    {
      name: "title",
      label: "Title",
      section: "Announcement",
      required: true,
      defaultValue: announcement?.title,
      placeholder: "Registration is now open",
    },
    {
      name: "content",
      label: "Content",
      type: "textarea",
      rows: 6,
      full: true,
      required: true,
      hint: "Plain text. Blank lines separate paragraphs.",
      defaultValue: announcement?.content,
    },
    {
      name: "linkLabel",
      label: "Link label",
      hint: "Optional. Requires a link destination.",
      defaultValue: announcement?.linkLabel,
      placeholder: "Register now",
    },
    {
      name: "linkUrl",
      label: "Link destination",
      hint: "An on-site path such as /register or a full https:// URL.",
      defaultValue: announcement?.linkUrl,
      placeholder: "/register",
    },
    {
      name: "publishDate",
      label: "Publish date",
      type: "datetime-local",
      section: "Visibility",
      hint: "Leave empty to publish immediately. Church time (WAT).",
      defaultValue: toDateTimeLocal(announcement?.publishDate),
    },
    {
      name: "expiresAt",
      label: "Expires",
      type: "datetime-local",
      hint: "Optional. The announcement disappears after this time.",
      defaultValue: toDateTimeLocal(announcement?.expiresAt),
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: announcement?.status ?? "ACTIVE",
      options: Object.entries(PUBLISH_STATUS_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "showAsBanner",
      label: "Show as homepage banner",
      type: "checkbox",
      hint: "Only one active announcement can be the banner.",
      defaultValue: announcement?.showAsBanner ?? false,
    },
  ];
}
