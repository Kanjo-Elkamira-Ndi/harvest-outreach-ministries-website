import type { AdminFormField } from "@/components/admin/admin-resource-form";
import {
  BRANCH_STATUS_LABELS,
  SERVICE_TYPE_LABELS,
  WEEKDAY_LABELS,
} from "@/config/admin-labels";

type Branch = {
  name: string;
  slug: string;
  location: string;
  address: string | null;
  city: string;
  countryCode: string;
  timezone: string;
  mapUrl: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  description: string | null;
  imageUrl: string | null;
  expectedLaunch: string | null;
  isHeadquarters: boolean;
  tagline: string | null;
  establishedYear: number | null;
  status: keyof typeof BRANCH_STATUS_LABELS;
  displayOrder: number;
};

export function branchFields(branch?: Branch): AdminFormField[] {
  return [
    {
      name: "name",
      label: "Branch name",
      section: "Branch details",
      required: true,
      defaultValue: branch?.name,
      placeholder: "Hand of God — Damas",
    },
    {
      name: "slug",
      label: "URL slug",
      hint: "Leave empty to generate it from the name.",
      defaultValue: branch?.slug,
    },
    {
      name: "tagline",
      label: "Tagline",
      hint: "A short line under the branch name.",
      defaultValue: branch?.tagline,
    },
    {
      name: "location",
      label: "Neighbourhood / area",
      required: true,
      defaultValue: branch?.location,
      placeholder: "Acacia",
    },
    {
      name: "city",
      label: "City",
      required: true,
      defaultValue: branch?.city,
    },
    {
      name: "address",
      label: "Street address",
      full: true,
      defaultValue: branch?.address,
    },
    {
      name: "countryCode",
      label: "Country code",
      hint: "Two letters, e.g. CM or US.",
      required: true,
      defaultValue: branch?.countryCode,
      placeholder: "CM",
    },
    {
      name: "timezone",
      label: "Time zone",
      hint: "IANA name, e.g. Africa/Douala.",
      required: true,
      defaultValue: branch?.timezone ?? "Africa/Douala",
    },
    {
      name: "establishedYear",
      label: "Established year",
      type: "number",
      min: 1800,
      max: 2200,
      defaultValue: branch?.establishedYear ?? undefined,
    },
    {
      name: "displayOrder",
      label: "Display order",
      type: "number",
      min: 0,
      defaultValue: branch?.displayOrder ?? 0,
    },

    {
      name: "contactPhone",
      label: "Contact phone",
      section: "Contact and map",
      type: "tel",
      defaultValue: branch?.contactPhone,
    },
    {
      name: "contactEmail",
      label: "Contact email",
      type: "email",
      defaultValue: branch?.contactEmail,
    },
    {
      name: "mapUrl",
      label: "Map link",
      full: true,
      hint: "An on-site path or a full https:// URL.",
      defaultValue: branch?.mapUrl,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      rows: 5,
      full: true,
      defaultValue: branch?.description,
    },

    {
      name: "imageUrl",
      label: "Photo",
      type: "image",
      section: "Publishing",
      hint: "Use an approved /media path or a full https:// URL.",
      defaultValue: branch?.imageUrl,
    },
    {
      name: "expectedLaunch",
      label: "Expected launch",
      hint: "Shown when the status is Coming soon.",
      defaultValue: branch?.expectedLaunch,
      placeholder: "2027",
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: branch?.status ?? "ACTIVE",
      options: Object.entries(BRANCH_STATUS_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "isHeadquarters",
      label: "This is the headquarters",
      type: "checkbox",
      hint: "Only one branch can be the headquarters.",
      defaultValue: branch?.isHeadquarters ?? false,
    },
  ];
}

type Service = {
  name: string;
  type: keyof typeof SERVICE_TYPE_LABELS;
  dayOfWeek: keyof typeof WEEKDAY_LABELS;
  startTime: string;
  endTime: string | null;
  displayOrder: number;
};

export function serviceFields(service?: Service): AdminFormField[] {
  return [
    {
      name: "name",
      label: "Service name",
      required: true,
      defaultValue: service?.name,
      placeholder: "Sunday Celebration Service",
    },
    {
      name: "type",
      label: "Type",
      type: "select",
      required: true,
      defaultValue: service?.type ?? "SUNDAY",
      options: Object.entries(SERVICE_TYPE_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "dayOfWeek",
      label: "Day",
      type: "select",
      required: true,
      defaultValue: service?.dayOfWeek ?? "SUNDAY",
      options: Object.entries(WEEKDAY_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "startTime",
      label: "Start time",
      type: "time",
      required: true,
      defaultValue: service?.startTime ?? "09:00",
    },
    {
      name: "endTime",
      label: "End time",
      type: "time",
      hint: "Optional. A time earlier than the start means it ends the next day (e.g. Cross over night service).",
      defaultValue: service?.endTime ?? undefined,
    },
    {
      name: "displayOrder",
      label: "Display order",
      type: "number",
      min: 0,
      defaultValue: service?.displayOrder ?? 0,
    },
  ];
}
