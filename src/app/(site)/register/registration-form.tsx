"use client";

import { startTransition, useActionState, useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, Loader2, MapPin, Printer, Ticket } from "lucide-react";
import { submitRegistration } from "@/server/actions/public/registration";
import {
  registrationFormSchema,
  type RegistrationFormState,
  type RegistrationFormValues,
} from "@/schemas/public/registration";
import { ATTENDANCE_LABELS } from "@/config/admin-labels";
import { formatDateRange } from "@/lib/dates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectInput } from "@/components/forms/select-input";
import { FormField } from "@/components/forms/form-field";
import { FormAlert } from "@/components/forms/form-alert";
import { CheckboxField } from "@/components/forms/checkbox-field";

export type RegistrationProgramme = {
  id: string;
  title: string;
  slug: string;
  startDate: Date;
  endDate: Date | null;
  timeLabel: string | null;
  venue: string | null;
};

const initial: RegistrationFormState = { status: "idle" };

const registeredAtFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export function RegistrationForm({
  programmes,
  defaultEventId,
  idempotencyKey,
}: {
  programmes: RegistrationProgramme[];
  defaultEventId?: string;
  idempotencyKey: string;
}) {
  const [state, action, pending] = useActionState(submitRegistration, initial);
  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationFormSchema),
    defaultValues: {
      eventId:
        defaultEventId && programmes.some((p) => p.id === defaultEventId)
          ? defaultEventId
          : (programmes[0]?.id ?? ""),
      fullName: "",
      email: "",
      phoneNumber: "",
      attendanceType: "IN_PERSON",
      privacy: false,
    },
  });

  // A server-side field error (e.g. a closed programme) should be visible next
  // to the control that caused it, not only in the summary alert.
  useEffect(() => {
    if (state.status !== "error") return;
    const first = Object.keys(state.fieldErrors ?? {})[0] as keyof RegistrationFormValues | undefined;
    if (first) form.setFocus(first);
  }, [state, form]);

  const onSubmit = form.handleSubmit((values) => {
    const fd = new FormData();
    fd.set("eventId", values.eventId);
    fd.set("fullName", values.fullName);
    fd.set("email", values.email);
    fd.set("phoneNumber", values.phoneNumber);
    fd.set("attendanceType", values.attendanceType);
    fd.set("privacy", values.privacy ? "on" : "");
    fd.set("idempotencyKey", idempotencyKey);
    startTransition(() => action(fd));
  });

  const errors = form.formState.errors;
  const err = (field: keyof RegistrationFormValues) =>
    errors[field]?.message ?? state.fieldErrors?.[field];

  if (state.status === "success" && state.confirmation) {
    return <RegistrationConfirmation state={state} />;
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <div aria-hidden className="absolute -left-[10000px] h-0 w-0 overflow-hidden">
        <label htmlFor="reg-company">Company</label>
        <input id="reg-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <FormField label="Programme" error={err("eventId")}>
        {(a11y) => (
          <SelectInput {...a11y} {...form.register("eventId")}>
            {programmes.length === 0 ? <option value="">No programmes are open right now</option> : null}
            {programmes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} — {formatDateRange(p.startDate, p.endDate)}
              </option>
            ))}
          </SelectInput>
        )}
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Full name" error={err("fullName")}>
          {(a11y) => <Input {...a11y} {...form.register("fullName")} autoComplete="name" placeholder="Your full name" />}
        </FormField>
        <FormField label="Email address" error={err("email")} hint="Your reference is sent here.">
          {(a11y) => (
            <Input
              {...a11y}
              {...form.register("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@example.com"
            />
          )}
        </FormField>
        <FormField label="Phone / WhatsApp" error={err("phoneNumber")}>
          {(a11y) => (
            <Input
              {...a11y}
              {...form.register("phoneNumber")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+237 6 00 00 00 00"
            />
          )}
        </FormField>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-charcoal">Attendance</legend>
          <div className="grid grid-cols-2 gap-3">
            {(["IN_PERSON", "ONLINE"] as const).map((value) => (
              <label
                key={value}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-md border border-input bg-white px-3.5 text-sm font-medium text-charcoal has-[:checked]:border-royal has-[:checked]:bg-royal-100/60 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-royal/15"
              >
                <input
                  type="radio"
                  value={value}
                  className="size-4 accent-royal"
                  {...form.register("attendanceType")}
                />
                {ATTENDANCE_LABELS[value]}
              </label>
            ))}
          </div>
          {err("attendanceType") ? (
            <p className="mt-2 text-sm font-medium text-destructive">{err("attendanceType")}</p>
          ) : null}
        </fieldset>
      </div>

      <CheckboxField
        {...form.register("privacy")}
        label={
          <>
            I agree that Harvest Tribe Global may use these details to manage my registration and contact me about
            this programme. My details are not published or shared for marketing.
          </>
        }
        error={err("privacy")}
      />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending || programmes.length === 0}>
          {pending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Reserving your seat…
            </>
          ) : (
            "Register and get my reference"
          )}
        </Button>
        <p className="text-sm text-stone">One registration reserves one seat.</p>
      </div>
    </form>
  );
}

function RegistrationConfirmation({ state }: { state: RegistrationFormState }) {
  const c = state.confirmation;
  if (!c) return null;
  return (
    <div className="rounded-lg border border-emerald-700/20 bg-emerald-50/60 p-6 md:p-8">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-emerald-700" aria-hidden />
        <div>
          <h2 className="font-display text-2xl font-semibold text-kingdom">
            {c.alreadyRegistered ? "You’re already registered" : "Your seat is reserved"}
          </h2>
          <p className="mt-1 text-charcoal">{state.message}</p>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-emerald-700/15 pt-5 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-semibold text-gold-deep">Reference number</dt>
          <dd className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold tracking-wide text-kingdom">
            <Ticket className="size-5 text-royal" aria-hidden />
            {c.referenceNumber}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-gold-deep">Name</dt>
          <dd className="mt-1 text-lg text-charcoal">{c.fullName}</dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-gold-deep">Programme</dt>
          <dd className="mt-1 text-lg text-charcoal">
            <Link href={`/events/${c.eventSlug}`} className="link-underline text-royal">
              {c.eventTitle}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-gold-deep">Attendance</dt>
          <dd className="mt-1 text-lg text-charcoal">{ATTENDANCE_LABELS[c.attendanceType]}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-sm font-semibold text-gold-deep">Registered</dt>
          <dd className="mt-1 text-charcoal">
            {registeredAtFormat.format(new Date(c.registeredAt))} WAT
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <Button type="button" variant="outline" onClick={() => window.print()}>
          <Printer aria-hidden /> Print confirmation
        </Button>
        <Button asChild variant="ghost">
          <Link href="/register">Register someone else</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/events">See all events</Link>
        </Button>
      </div>
      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone print:hidden">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="size-4" aria-hidden /> Save the date and arrive a little early.
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-4" aria-hidden /> Venue and times are on the event page.
        </span>
      </p>
    </div>
  );
}
