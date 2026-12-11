import type { Weekday } from "@/generated/prisma/enums";

/**
 * Date helpers. Event dates are stored as Postgres DATE values, which arrive
 * as JS Dates at UTC midnight — so every calendar formatter here uses UTC to
 * avoid off-by-one days for visitors in other time zones.
 */

const CHURCH_TZ = "Africa/Douala";

/** Today's calendar date in Cameroon, as a UTC-midnight Date (matches DATE columns). */
export function churchToday(now: Date = new Date()): Date {
  const ymd = new Intl.DateTimeFormat("en-CA", {
    timeZone: CHURCH_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return new Date(`${ymd}T00:00:00.000Z`);
}

const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "22–31 December 2026", "30 December 2026 – 2 January 2027", "From 3 November 2026". */
export function formatDateRange(start: Date, end: Date | null): string {
  if (!end) return `From ${fullDate.format(start)}`;
  const sameDay = start.getTime() === end.getTime();
  if (sameDay) return fullDate.format(start);
  const sameMonth =
    start.getUTCFullYear() === end.getUTCFullYear() && start.getUTCMonth() === end.getUTCMonth();
  if (sameMonth) return `${start.getUTCDate()}–${fullDate.format(end)}`;
  if (start.getUTCFullYear() === end.getUTCFullYear())
    return `${dayMonth.format(start)} – ${fullDate.format(end)}`;
  return `${fullDate.format(start)} – ${fullDate.format(end)}`;
}

const shortMonth = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

/**
 * Parts for the large calendar plate on event listings.
 *  • single day      → "22" / "Dec 2026"
 *  • same-month run  → "22–31" / "Dec 2026"
 *  • cross-month run → "30 Dec" / "– 2 Jan"
 *  • ongoing         → "Now" / "in session"
 */
export function datePlate(start: Date, end: Date | null, ongoing = false) {
  if (ongoing) return { primary: "Now", secondary: "in session", isRange: false };
  const y = start.getUTCFullYear();
  if (!end || end.getTime() === start.getTime())
    return { primary: String(start.getUTCDate()), secondary: `${shortMonth.format(start)} ${y}`, isRange: false };
  if (start.getUTCMonth() === end.getUTCMonth() && y === end.getUTCFullYear())
    return {
      primary: `${start.getUTCDate()}–${end.getUTCDate()}`,
      secondary: `${shortMonth.format(start)} ${y}`,
      isRange: true,
    };
  return {
    primary: `${start.getUTCDate()} ${shortMonth.format(start)}`,
    secondary: `– ${end.getUTCDate()} ${shortMonth.format(end)}`,
    isRange: true,
  };
}

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** "17:00" → "5:00 PM". Service times are stored as 24-hour "HH:MM" strings. */
export function formatServiceTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatServiceRange(start: string, end: string | null): string {
  return end ? `${formatServiceTime(start)} – ${formatServiceTime(end)}` : formatServiceTime(start);
}

const WEEKDAY_LABEL: Record<Weekday, string> = {
  SUNDAY: "Sunday",
  MONDAY: "Monday",
  TUESDAY: "Tuesday",
  WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday",
  FRIDAY: "Friday",
  SATURDAY: "Saturday",
};

export function weekdayLabel(day: Weekday): string {
  return WEEKDAY_LABEL[day];
}

/**
 * Generic zone label for a branch, e.g. "WAT" or "ET" (FR-66). Uses the
 * DST-independent generic name so it never depends on the current date.
 */
const LABEL_REFERENCE_DATE = new Date(Date.UTC(2026, 0, 15));
export function timeZoneLabel(timeZone: string): string {
  // Intl renders Africa/Douala as "GMT+1"; the commonly understood name is WAT.
  if (timeZone === "Africa/Douala" || timeZone === "Africa/Lagos") return "WAT";
  const part = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "shortGeneric" })
    .formatToParts(LABEL_REFERENCE_DATE)
    .find((p) => p.type === "timeZoneName")?.value;
  return part ?? timeZone;
}

export function countryName(code: string): string {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
}

/** `YYYY-MM-DD` for a date input (event dates are already UTC-midnight). */
export function toDateInput(date: Date | null | undefined): string {
  return date ? date.toISOString().slice(0, 10) : "";
}

/** `YYYY-MM-DDTHH:mm` in the church time zone, for datetime-local inputs. */
export function toDateTimeLocal(date: Date | null | undefined): string {
  if (!date) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CHURCH_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}
