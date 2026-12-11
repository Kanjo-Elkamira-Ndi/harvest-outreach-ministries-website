"use client";

import { startTransition, useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContact } from "@/server/actions/public/contact";
import { contactFormSchema, type ContactFormState, type ContactFormValues } from "@/schemas/public/contact";
import { MESSAGE_REASONS } from "@/config/admin-labels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SelectInput } from "@/components/forms/select-input";
import { FormField } from "@/components/forms/form-field";
import { FormAlert } from "@/components/forms/form-alert";
import { CheckboxField } from "@/components/forms/checkbox-field";

const initial: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      reason: "GENERAL_ENQUIRY",
      subject: "",
      message: "",
      privacy: false,
    },
  });

  useEffect(() => {
    if (state.status !== "error") return;
    const first = Object.keys(state.fieldErrors ?? {})[0] as keyof ContactFormValues | undefined;
    if (first) form.setFocus(first);
  }, [state, form]);

  const onSubmit = form.handleSubmit((values) => {
    const fd = new FormData();
    fd.set("name", values.name);
    fd.set("email", values.email);
    fd.set("phone", values.phone ?? "");
    fd.set("reason", values.reason);
    fd.set("subject", values.subject);
    fd.set("message", values.message);
    fd.set("privacy", values.privacy ? "on" : "");
    startTransition(() => action(fd));
  });

  const errors = form.formState.errors;
  const err = (field: keyof ContactFormValues) => errors[field]?.message ?? state.fieldErrors?.[field];

  if (state.status === "success") {
    return (
      <div className="rounded-lg border border-emerald-700/20 bg-emerald-50/70 p-6 md:p-8">
        <CheckCircle2 className="size-7 text-emerald-700" aria-hidden />
        <h2 className="mt-3 font-display text-2xl font-semibold text-kingdom">Message received</h2>
        <p className="mt-2 leading-relaxed text-charcoal">{state.message}</p>
        <Button type="button" variant="outline" className="mt-6" onClick={() => window.location.reload()}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <div aria-hidden className="absolute -left-[10000px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Full name" error={err("name")}>
          {(a11y) => <Input {...a11y} {...form.register("name")} autoComplete="name" placeholder="Your full name" />}
        </FormField>
        <FormField label="Email address" error={err("email")}>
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
        <FormField label="Phone / WhatsApp" hint="Optional" error={err("phone")}>
          {(a11y) => (
            <Input
              {...a11y}
              {...form.register("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+237 6 00 00 00 00"
            />
          )}
        </FormField>
        <FormField label="Reason for contacting us" error={err("reason")}>
          {(a11y) => (
            <SelectInput {...a11y} {...form.register("reason")}>
              {MESSAGE_REASONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </SelectInput>
          )}
        </FormField>
      </div>

      <FormField label="Subject" error={err("subject")}>
        {(a11y) => <Input {...a11y} {...form.register("subject")} placeholder="How can we help?" />}
      </FormField>

      <FormField
        label="Message"
        hint="For a prayer request, share only what you are comfortable providing. Prayer requests are kept confidential."
        error={err("message")}
      >
        {(a11y) => <Textarea {...a11y} {...form.register("message")} rows={6} className="min-h-40" />}
      </FormField>

      <CheckboxField
        {...form.register("privacy")}
        label="I agree that Harvest Tribe Global may use these details to respond to my message. My details are not published or shared for marketing."
        error={err("privacy")}
      />

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send aria-hidden /> Send message
          </>
        )}
      </Button>
    </form>
  );
}
