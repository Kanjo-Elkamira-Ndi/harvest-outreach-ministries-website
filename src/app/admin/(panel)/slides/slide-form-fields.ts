import type { AdminFormField } from "@/components/admin/admin-resource-form";
import { PUBLISH_STATUS_LABELS } from "@/config/admin-labels";
import { toDateTimeLocal } from "@/lib/dates";

type Slide = {
  headline: string;
  eyebrow: string | null;
  subtext: string;
  imageDesktopUrl: string;
  imageMobileUrl: string;
  imageAlt: string;
  imagePosition: string | null;
  ctaLabel: string;
  ctaLink: string;
  displayOrder: number;
  startsAt: Date | null;
  endsAt: Date | null;
  status: keyof typeof PUBLISH_STATUS_LABELS;
  eventId: string | null;
};

export function slideFields({
  slide,
  events,
}: {
  slide?: Slide;
  events: { id: string; title: string }[];
}): AdminFormField[] {
  return [
    {
      name: "headline",
      label: "Headline",
      section: "Slide copy",
      required: true,
      defaultValue: slide?.headline,
      placeholder: "A house of worship. A family of purpose.",
    },
    {
      name: "eyebrow",
      label: "Eyebrow",
      hint: "A short line above the headline.",
      defaultValue: slide?.eyebrow,
      placeholder: "The Gathering of Kingdom Lions 2.0",
    },
    {
      name: "subtext",
      label: "Subtext",
      type: "textarea",
      rows: 3,
      full: true,
      required: true,
      defaultValue: slide?.subtext,
    },
    {
      name: "ctaLabel",
      label: "Button label",
      required: true,
      defaultValue: slide?.ctaLabel,
      placeholder: "Register for the gathering",
    },
    {
      name: "ctaLink",
      label: "Button link",
      required: true,
      defaultValue: slide?.ctaLink,
      placeholder: "/register",
    },

    {
      name: "imageDesktopUrl",
      label: "Desktop image",
      type: "image",
      section: "Photography",
      required: true,
      hint: "Use an approved /media path or a full https:// URL.",
      defaultValue: slide?.imageDesktopUrl,
    },
    {
      name: "imageMobileUrl",
      label: "Mobile image",
      type: "image",
      required: true,
      hint: "Usually the same photo; choose a version that crops well on a phone.",
      defaultValue: slide?.imageMobileUrl,
    },
    {
      name: "imageAlt",
      label: "Image description",
      full: true,
      required: true,
      hint: "Describe the photo for screen readers.",
      defaultValue: slide?.imageAlt,
    },
    {
      name: "imagePosition",
      label: "Focal point",
      hint: "Optional CSS position, e.g. 50% 40%.",
      defaultValue: slide?.imagePosition,
      placeholder: "50% 40%",
    },

    {
      name: "displayOrder",
      label: "Display order",
      type: "number",
      min: 0,
      section: "Schedule and visibility",
      defaultValue: slide?.displayOrder ?? 0,
    },
    {
      name: "startsAt",
      label: "Starts",
      type: "datetime-local",
      hint: "Optional. Church time (WAT).",
      defaultValue: toDateTimeLocal(slide?.startsAt),
    },
    {
      name: "endsAt",
      label: "Ends",
      type: "datetime-local",
      hint: "Optional. The slide hides automatically after this time.",
      defaultValue: toDateTimeLocal(slide?.endsAt),
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: slide?.status ?? "ACTIVE",
      options: Object.entries(PUBLISH_STATUS_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "eventId",
      label: "Linked event",
      type: "select",
      hint: "Optional. The slide disappears after the event ends.",
      defaultValue: slide?.eventId ?? "",
      options: events.map((event) => ({ value: event.id, label: event.title })),
    },
  ];
}
