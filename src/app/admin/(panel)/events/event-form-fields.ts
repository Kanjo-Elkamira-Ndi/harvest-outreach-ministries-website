import type { AdminFormField } from "@/components/admin/admin-resource-form";
import { EVENT_KIND_LABELS, EVENT_STATUS_LABELS } from "@/config/admin-labels";
import { toDateInput, toDateTimeLocal } from "@/lib/dates";

type ParentOption = { id: string; title: string; startDate: Date };

/** Field definitions shared by the create and edit event screens. */
export function eventFields({
  parents,
  event,
  defaultParentId,
}: {
  parents: ParentOption[];
  defaultParentId?: string;
  event?: {
    title: string;
    titleFr: string | null;
    slug: string;
    theme: string | null;
    themeFr: string | null;
    summary: string;
    description: string;
    kind: keyof typeof EVENT_KIND_LABELS;
    startDate: Date;
    endDate: Date | null;
    timeLabel: string | null;
    venue: string | null;
    speakers: string | null;
    imageUrl: string | null;
    imageAlt: string | null;
    status: keyof typeof EVENT_STATUS_LABELS;
    isFeatured: boolean;
    registrationOpen: boolean;
    displayOrder: number;
    parentId: string | null;
    capacity: number | null;
    registrationClosesAt: Date | null;
  };
}): AdminFormField[] {
  return [
    {
      name: "title",
      label: "Title",
      section: "Event details",
      required: true,
      defaultValue: event?.title,
      placeholder: "The Gathering of Kingdom Lions 2.0",
    },
    {
      name: "titleFr",
      label: "French title",
      hint: "Optional. Shown beneath the English title.",
      lang: "fr",
      defaultValue: event?.titleFr,
    },
    {
      name: "slug",
      label: "URL slug",
      hint: "Leave empty to generate it from the title.",
      defaultValue: event?.slug,
      placeholder: "gathering-of-kingdom-lions-2-0",
    },
    {
      name: "kind",
      label: "Kind",
      type: "select",
      required: true,
      defaultValue: event?.kind ?? "CONFERENCE",
      options: Object.entries(EVENT_KIND_LABELS).map(([value, label]) => ({ value, label })),
    },
    { name: "theme", label: "Theme", defaultValue: event?.theme, placeholder: "The New Priesthood" },
    { name: "themeFr", label: "French theme", lang: "fr", defaultValue: event?.themeFr },
    {
      name: "summary",
      label: "Short summary",
      hint: "One or two lines shown on cards. Up to 320 characters.",
      full: true,
      required: true,
      defaultValue: event?.summary,
    },
    {
      name: "description",
      label: "Full description",
      type: "textarea",
      rows: 10,
      full: true,
      required: true,
      hint: "Blank lines separate paragraphs. Plain text only.",
      defaultValue: event?.description,
    },
    {
      name: "speakers",
      label: "Speakers",
      type: "textarea",
      rows: 3,
      full: true,
      hint: "One speaker per line.",
      defaultValue: event?.speakers,
    },

    {
      name: "startDate",
      label: "Start date",
      type: "date",
      section: "Schedule and registration",
      required: true,
      defaultValue: toDateInput(event?.startDate),
    },
    {
      name: "endDate",
      label: "End date",
      type: "date",
      hint: "Leave empty for an ongoing event.",
      defaultValue: toDateInput(event?.endDate),
    },
    { name: "timeLabel", label: "Time label", defaultValue: event?.timeLabel, placeholder: "Nightly, 9:00 PM" },
    { name: "venue", label: "Venue", defaultValue: event?.venue },
    {
      name: "registrationClosesAt",
      label: "Registration closes",
      type: "datetime-local",
      hint: "Optional. Church time (WAT).",
      defaultValue: toDateTimeLocal(event?.registrationClosesAt),
    },
    {
      name: "capacity",
      label: "Seat capacity",
      type: "number",
      min: 1,
      hint: "Optional. One registration reserves one seat.",
      defaultValue: event?.capacity ?? undefined,
    },
    {
      name: "registrationOpen",
      label: "Registration open",
      type: "checkbox",
      hint: "Turn off to show the event without a booking button.",
      defaultValue: event?.registrationOpen ?? true,
    },
    {
      name: "displayOrder",
      label: "Display order",
      type: "number",
      min: 0,
      defaultValue: event?.displayOrder ?? 0,
    },

    {
      name: "imageUrl",
      label: "Image",
      type: "image",
      section: "Page and publishing",
      hint: "Choose an approved photo or paste a path.",
      defaultValue: event?.imageUrl,
    },
    {
      name: "imageAlt",
      label: "Image description",
      hint: "Describe the photo for screen readers.",
      defaultValue: event?.imageAlt,
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: event?.status ?? "DRAFT",
      options: Object.entries(EVENT_STATUS_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "parentId",
      label: "Parent event",
      type: "select",
      hint: "Use this to place the event inside a conference.",
      defaultValue: event?.parentId ?? defaultParentId ?? "",
      options: parents.map((p) => ({ value: p.id, label: p.title })),
    },
    {
      name: "isFeatured",
      label: "Feature on the homepage",
      type: "checkbox",
      hint: "Only one event is featured at a time.",
      defaultValue: event?.isFeatured ?? false,
    },
  ];
}
