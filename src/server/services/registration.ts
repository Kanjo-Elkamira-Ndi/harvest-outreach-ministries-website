import "server-only";
import { db } from "@/server/db/client";
import { churchToday } from "@/lib/dates";
import type { AttendanceType } from "@/generated/prisma/enums";

/**
 * Registration business rules. Kept out of the Server Action so the rules can
 * be tested directly: eligibility, idempotency, duplicate email, capacity and
 * gap-free reference numbers all happen inside one transaction.
 */

export type RegistrationRequest = {
  eventId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  attendanceType: AttendanceType;
  idempotencyKey: string;
};

export type RegistrationResult = {
  referenceNumber: string;
  fullName: string;
  eventTitle: string;
  eventSlug: string;
  attendanceType: AttendanceType;
  registeredAt: Date;
  alreadyRegistered: boolean;
};

export type RegistrationFailureCode =
  | "EVENT_NOT_FOUND"
  | "EVENT_CLOSED"
  | "PARENT_EVENT"
  | "CAPACITY_FULL"
  | "INVALID_KEY";

export class RegistrationError extends Error {
  code: RegistrationFailureCode;
  constructor(code: RegistrationFailureCode, message: string) {
    super(message);
    this.name = "RegistrationError";
    this.code = code;
  }
}

type EventSnapshot = {
  id: string;
  title: string;
  slug: string;
  status: string;
  registration_open: boolean;
  capacity: number | null;
  start_date: Date;
  end_date: Date | null;
  registration_closes_at: Date | null;
  parent_id: string | null;
};

function closedMessage() {
  return "Registration for this programme is closed. Please choose another programme or contact us.";
}

function toResult(row: {
  referenceNumber: string;
  fullName: string;
  attendanceType: AttendanceType;
  registeredAt: Date;
  event: { title: string; slug: string };
}, alreadyRegistered: boolean): RegistrationResult {
  return {
    referenceNumber: row.referenceNumber,
    fullName: row.fullName,
    eventTitle: row.event.title,
    eventSlug: row.event.slug,
    attendanceType: row.attendanceType,
    registeredAt: row.registeredAt,
    alreadyRegistered,
  };
}

function isUniqueViolation(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code?: unknown }).code === "P2002",
  );
}

/** Reference numbers are permanent, so the prefix is defined in one place. */
export function formatReference(year: number, sequence: number): string {
  return `HTG-${year}-${String(sequence).padStart(4, "0")}`;
}

export async function registerForEvent(input: RegistrationRequest): Promise<RegistrationResult> {
  const today = churchToday();
  const year = today.getUTCFullYear();

  // Fast, friendly checks before opening a transaction.
  const event = await db.event.findFirst({
    where: { id: input.eventId, status: "PUBLISHED" },
    select: {
      id: true,
      title: true,
      slug: true,
      endDate: true,
      registrationOpen: true,
      registrationClosesAt: true,
      parentId: true,
      programs: { where: { status: "PUBLISHED" }, select: { id: true }, take: 1 },
    },
  });
  if (!event) {
    throw new RegistrationError("EVENT_NOT_FOUND", "That programme could not be found. Please choose another.");
  }
  if (event.programs.length > 0) {
    throw new RegistrationError(
      "PARENT_EVENT",
      "Choose one of the programmes inside this event, not the event itself.",
    );
  }
  if (!event.registrationOpen) throw new RegistrationError("EVENT_CLOSED", closedMessage());
  if (event.registrationClosesAt && event.registrationClosesAt.getTime() < Date.now()) {
    throw new RegistrationError("EVENT_CLOSED", closedMessage());
  }
  if (event.endDate && event.endDate < today) {
    throw new RegistrationError("EVENT_CLOSED", "This programme has ended.");
  }

  try {
    return await db.$transaction(async (tx) => {
      // 1. A repeated submission with the same key returns the first result.
      const byKey = await tx.registration.findUnique({
        where: { idempotencyKey: input.idempotencyKey },
        select: {
          referenceNumber: true,
          fullName: true,
          attendanceType: true,
          registeredAt: true,
          eventId: true,
          event: { select: { title: true, slug: true } },
        },
      });
      if (byKey) {
        if (byKey.eventId !== input.eventId) {
          throw new RegistrationError("INVALID_KEY", "Please reload the page and try again.");
        }
        return toResult(byKey, true);
      }

      // 2. Lock the event row so capacity checks cannot race.
      const [locked] = await tx.$queryRaw<EventSnapshot[]>`
        SELECT id, title, slug, status, registration_open, capacity,
               start_date, end_date, registration_closes_at, parent_id
        FROM events
        WHERE id = ${input.eventId}::uuid
        FOR UPDATE`;
      if (!locked || locked.status !== "PUBLISHED" || !locked.registration_open) {
        throw new RegistrationError("EVENT_CLOSED", closedMessage());
      }
      if (locked.registration_closes_at && locked.registration_closes_at.getTime() < Date.now()) {
        throw new RegistrationError("EVENT_CLOSED", closedMessage());
      }
      if (locked.end_date && locked.end_date < today) {
        throw new RegistrationError("EVENT_CLOSED", "This programme has ended.");
      }

      // 3. Same email + event: return the confirmed record, or reactivate a
      //    previously cancelled one.
      const byEmail = await tx.registration.findUnique({
        where: { eventId_email: { eventId: input.eventId, email: input.email } },
        select: {
          referenceNumber: true,
          fullName: true,
          attendanceType: true,
          registeredAt: true,
          status: true,
          eventId: true,
          event: { select: { title: true, slug: true } },
        },
      });
      if (byEmail?.status === "CONFIRMED") {
        return toResult(byEmail, true);
      }

      // 4. Optional seat limit (one registration = one seat).
      if (locked.capacity != null) {
        const confirmed = await tx.registration.count({
          where: { eventId: input.eventId, status: "CONFIRMED" },
        });
        if (confirmed >= locked.capacity) {
          throw new RegistrationError(
            "CAPACITY_FULL",
            "This programme is now full. Please contact us so we can help.",
          );
        }
      }

      if (byEmail) {
        const reactivated = await tx.registration.update({
          where: { eventId_email: { eventId: input.eventId, email: input.email } },
          data: {
            fullName: input.fullName,
            phoneNumber: input.phoneNumber,
            attendanceType: input.attendanceType,
            status: "CONFIRMED",
            cancelledAt: null,
            cancelledById: null,
          },
          select: {
            referenceNumber: true,
            fullName: true,
            attendanceType: true,
            registeredAt: true,
            eventId: true,
            event: { select: { title: true, slug: true } },
          },
        });
        return toResult(reactivated, false);
      }

      // 5. Gap-free per-year sequence. The counter row stays locked until the
      //    transaction commits, so concurrent registrations get distinct refs.
      const [counter] = await tx.$queryRaw<{ last_value: number }[]>`
        INSERT INTO registration_counters (year, last_value)
        VALUES (${year}, 1)
        ON CONFLICT (year) DO UPDATE SET last_value = registration_counters.last_value + 1
        RETURNING last_value`;

      const created = await tx.registration.create({
        data: {
          referenceNumber: formatReference(year, counter.last_value),
          fullName: input.fullName,
          email: input.email,
          phoneNumber: input.phoneNumber,
          attendanceType: input.attendanceType,
          eventId: input.eventId,
          idempotencyKey: input.idempotencyKey,
        },
        select: {
          referenceNumber: true,
          fullName: true,
          attendanceType: true,
          registeredAt: true,
          eventId: true,
          event: { select: { title: true, slug: true } },
        },
      });
      return toResult(created, false);
    });
  } catch (error) {
    if (error instanceof RegistrationError) throw error;

    // A concurrent request may have inserted the same key or email between our
    // read and write. Return that winning row instead of an error.
    if (isUniqueViolation(error)) {
      const row =
        (await db.registration.findUnique({
          where: { idempotencyKey: input.idempotencyKey },
          select: {
            referenceNumber: true,
            fullName: true,
            attendanceType: true,
            registeredAt: true,
            eventId: true,
            event: { select: { title: true, slug: true } },
          },
        })) ??
        (await db.registration.findUnique({
          where: { eventId_email: { eventId: input.eventId, email: input.email } },
          select: {
            referenceNumber: true,
            fullName: true,
            attendanceType: true,
            registeredAt: true,
            eventId: true,
            event: { select: { title: true, slug: true } },
          },
        }));
      if (row) return toResult(row, true);
    }
    throw error;
  }
}
