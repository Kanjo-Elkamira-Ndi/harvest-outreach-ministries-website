import type { NextRequest } from "next/server";
import { getRegistrationsForExport } from "@/server/queries/admin/registrations";
import { toCsv, csvResponse } from "@/server/csv";
import {
  ATTENDANCE_LABELS,
  REGISTRATION_STATUS_LABELS,
} from "@/config/admin-labels";
import type { AttendanceType, RegistrationStatus } from "@/generated/prisma/enums";

const statuses: RegistrationStatus[] = ["CONFIRMED", "CANCELLED"];
const attendanceTypes: AttendanceType[] = ["IN_PERSON", "ONLINE"];

/** CSV export for the filtered registration list (FR-26). */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const q = params.get("q")?.trim().slice(0, 120) ?? "";
  const eventId = params.get("eventId")?.trim().slice(0, 64) ?? "";
  const statusParam = params.get("status")?.toUpperCase() ?? "";
  const attendanceParam = params.get("attendance")?.toUpperCase() ?? "";
  const status = statuses.includes(statusParam as RegistrationStatus)
    ? (statusParam as RegistrationStatus)
    : "ALL";
  const attendance = attendanceTypes.includes(attendanceParam as AttendanceType)
    ? (attendanceParam as AttendanceType)
    : "ALL";

  const rows = await getRegistrationsForExport({ q, eventId, status, attendance });

  const csv = toCsv([
    ["Reference", "Full name", "Email", "Phone", "Attendance", "Status", "Event", "Registered at"],
    ...rows.map((row) => [
      row.referenceNumber,
      row.fullName,
      row.email,
      row.phoneNumber,
      ATTENDANCE_LABELS[row.attendanceType],
      REGISTRATION_STATUS_LABELS[row.status],
      row.event.title,
      row.registeredAt,
    ]),
  ]);

  return csvResponse(`registrations-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
