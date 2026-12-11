import type {
  AttendanceType,
  BranchStatus,
  EventKind,
  EventStatus,
  MessageReason,
  MessageStatus,
  PublishStatus,
  RegistrationStatus,
  Role,
  ServiceType,
  Weekday,
} from "@/generated/prisma/enums";

/** Human labels for database enums, shared by admin lists, forms and badges. */

export const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: "Super administrator",
  ADMIN: "Administrator",
  EDITOR: "Editor",
};

export const EVENT_STATUS_LABELS: Record<EventStatus, string> = {
  DRAFT: "Draft",
  PUBLISHED: "Published",
  COMPLETED: "Completed",
};

export const EVENT_KIND_LABELS: Record<EventKind, string> = {
  CONFERENCE: "Conference",
  PRAYER: "Prayer",
  TRAINING: "Training",
  SERVICE: "Service",
  OTHER: "Other",
};

export const ATTENDANCE_LABELS: Record<AttendanceType, string> = {
  IN_PERSON: "In person",
  ONLINE: "Online",
};

export const REGISTRATION_STATUS_LABELS: Record<RegistrationStatus, string> = {
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
};

export const PUBLISH_STATUS_LABELS: Record<PublishStatus, string> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
};

export const BRANCH_STATUS_LABELS: Record<BranchStatus, string> = {
  ACTIVE: "Active",
  COMING_SOON: "Coming soon",
  INACTIVE: "Inactive",
};

export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  MIDWEEK: "Midweek",
  SUNDAY: "Sunday",
  OTHER: "Other",
};

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  SUNDAY: "Sunday",
  MONDAY: "Monday",
  TUESDAY: "Tuesday",
  WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday",
  FRIDAY: "Friday",
  SATURDAY: "Saturday",
};

export const MESSAGE_STATUS_LABELS: Record<MessageStatus, string> = {
  NEW: "New",
  READ: "Read",
  ARCHIVED: "Archived",
};

export const MESSAGE_REASONS: { value: MessageReason; label: string }[] = [
  { value: "GENERAL_ENQUIRY", label: "General Enquiry" },
  { value: "PRAYER_REQUEST", label: "Prayer Request" },
  { value: "BRANCH_INFORMATION", label: "Branch Information" },
  { value: "EVENTS", label: "Events" },
  { value: "CHARITY", label: "Charity" },
  { value: "TESTIMONY", label: "Testimony" },
  { value: "OTHER", label: "Other" },
];

export const MESSAGE_REASON_LABELS = Object.fromEntries(
  MESSAGE_REASONS.map((r) => [r.value, r.label]),
) as Record<MessageReason, string>;

/** Badge tone names used by <StatusBadge>. */
export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

export const EVENT_STATUS_TONE: Record<EventStatus, BadgeTone> = {
  DRAFT: "neutral",
  PUBLISHED: "success",
  COMPLETED: "info",
};

export const REGISTRATION_STATUS_TONE: Record<RegistrationStatus, BadgeTone> = {
  CONFIRMED: "success",
  CANCELLED: "danger",
};

export const MESSAGE_STATUS_TONE: Record<MessageStatus, BadgeTone> = {
  NEW: "warning",
  READ: "info",
  ARCHIVED: "neutral",
};

export const PUBLISH_STATUS_TONE: Record<PublishStatus, BadgeTone> = {
  ACTIVE: "success",
  INACTIVE: "neutral",
};

export const BRANCH_STATUS_TONE: Record<BranchStatus, BadgeTone> = {
  ACTIVE: "success",
  COMING_SOON: "warning",
  INACTIVE: "neutral",
};

export const MESSAGE_REASON_OPTIONS = MESSAGE_REASONS;
