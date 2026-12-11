"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader2, Save } from "lucide-react";
import type { FormState } from "@/lib/form-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SelectInput } from "@/components/forms/select-input";
import { FormField } from "@/components/forms/form-field";
import { FormAlert } from "@/components/forms/form-alert";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { mediaLibrary } from "@/config/media-library";

export type AdminFormAction = (prev: FormState, formData: FormData) => Promise<FormState>;

export type AdminFormField = {
  name: string;
  label: string;
  type?:
    | "text"
    | "email"
    | "tel"
    | "url"
    | "number"
    | "date"
    | "time"
    | "datetime-local"
    | "password"
    | "textarea"
    | "select"
    | "checkbox"
    | "image";
  section?: string;
  hint?: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  defaultValue?: string | number | boolean | null;
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
  full?: boolean;
  autoComplete?: string;
  lang?: string;
};

/**
 * Generic create/edit form for admin resources. Fields are declared by the
 * page and rendered here; the Server Action remains the authority. Controls
 * are uncontrolled so the form posts natively when JavaScript is unavailable.
 */
export function AdminResourceForm({
  action,
  fields,
  submitLabel = "Save changes",
  cancelHref,
  hidden,
}: {
  action: AdminFormAction;
  fields: AdminFormField[];
  submitLabel?: string;
  cancelHref?: string;
  hidden?: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as FormState);

  const groups: { section: string; fields: AdminFormField[] }[] = [];
  for (const field of fields) {
    const section = field.section ?? "";
    const last = groups.at(-1);
    if (last && last.section === section) last.fields.push(field);
    else groups.push({ section, fields: [field] });
  }

  return (
    <form action={formAction} className="max-w-4xl space-y-6">
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      {hidden
        ? Object.entries(hidden).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))
        : null}

      {groups.map((group, index) => {
        const body = (
          <div className="grid gap-6 md:grid-cols-2">
            {group.fields.map((field) => (
              <AdminFieldControl key={field.name} field={field} error={state.fieldErrors?.[field.name]} />
            ))}
          </div>
        );
        if (!group.section) return <div key={`group-${index}`}>{body}</div>;
        return (
          <fieldset key={`group-${index}`} className="rounded-lg border bg-white p-5 md:p-6">
            <legend className="px-2 font-display text-lg font-semibold text-kingdom">{group.section}</legend>
            {body}
          </fieldset>
        );
      })}

      <div className="flex flex-wrap items-center gap-3 border-t pt-6">
        <Button type="submit" disabled={pending}>
          {pending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Saving…
            </>
          ) : (
            <>
              <Save aria-hidden /> {submitLabel}
            </>
          )}
        </Button>
        {cancelHref ? (
          <Button asChild variant="ghost">
            <Link href={cancelHref}>Cancel</Link>
          </Button>
        ) : null}
      </div>
    </form>
  );
}

function AdminFieldControl({ field, error }: { field: AdminFormField; error?: string }) {
  if (field.type === "checkbox") {
    return (
      <div className="md:col-span-1">
        <CheckboxField
          name={field.name}
          defaultChecked={Boolean(field.defaultValue)}
          label={
            <>
              <span className="font-semibold">{field.label}</span>
              {field.hint ? <span className="mt-0.5 block text-stone">{field.hint}</span> : null}
            </>
          }
          error={error}
        />
      </div>
    );
  }

  return (
    <FormField
      label={field.label}
      hint={field.hint}
      error={error}
      className={field.full ? "md:col-span-2" : undefined}
    >
      {(a11y) => {
        switch (field.type) {
          case "textarea":
            return (
              <Textarea
                {...a11y}
                name={field.name}
                defaultValue={textValue(field.defaultValue)}
                placeholder={field.placeholder}
                rows={field.rows ?? 6}
                required={field.required}
                lang={field.lang}
              />
            );
          case "select":
            return (
              <SelectInput
                {...a11y}
                name={field.name}
                defaultValue={textValue(field.defaultValue)}
                required={field.required}
              >
                {field.required ? null : <option value="">—</option>}
                {(field.options ?? []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectInput>
            );
          case "image":
            return (
              <ImagePathField
                {...a11y}
                name={field.name}
                defaultValue={displayValue(field.defaultValue)}
                placeholder={field.placeholder}
                required={field.required}
              />
            );
          default:
            return (
              <Input
                {...a11y}
                name={field.name}
                type={field.type ?? "text"}
                defaultValue={textValue(field.defaultValue)}
                placeholder={field.placeholder}
                required={field.required}
                min={field.min}
                max={field.max}
                step={field.step}
                autoComplete={field.autoComplete}
                lang={field.lang}
              />
            );
        }
      }}
    </FormField>
  );
}

function textValue(value: AdminFormField["defaultValue"]): string | number | undefined {
  if (value === null || typeof value === "boolean") return undefined;
  return value;
}

function displayValue(value: AdminFormField["defaultValue"]): string | undefined {
  return value === null || value === undefined || typeof value === "boolean" ? undefined : String(value);
}

/** Text input with a preview and the approved media library as suggestions. */
function ImagePathField({
  name,
  defaultValue,
  placeholder,
  required,
  ...a11y
}: {
  name: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  id: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
}) {
  const [value, setValue] = React.useState(defaultValue ?? "");
  const listId = `${a11y.id}-media`;
  const local = value.startsWith("/");
  return (
    <div className="space-y-3">
      <Input
        {...a11y}
        name={name}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder ?? "/media/… or https://…"}
        list={listId}
        required={required}
      />
      <datalist id={listId}>
        {mediaLibrary.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </datalist>
      {local ? (
        <div className="flex items-center gap-3">
          <Image
            src={value}
            alt=""
            width={320}
            height={160}
            unoptimized
            className="h-24 w-auto max-w-full rounded border border-hairline object-cover"
          />
          <span className="text-xs break-all text-stone">{value}</span>
        </div>
      ) : value ? (
        <p className="text-xs break-all text-stone">{value}</p>
      ) : null}
    </div>
  );
}
