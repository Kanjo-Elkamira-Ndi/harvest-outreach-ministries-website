/** Normalises FormData values before they reach a Zod schema. */

export function str(value: FormDataEntryValue | null | undefined): string {
  return typeof value === "string" ? value : "";
}

export function optStr(value: FormDataEntryValue | null | undefined): string | undefined {
  const text = str(value).trim();
  return text ? text : undefined;
}

export function bool(value: FormDataEntryValue | null | undefined): boolean {
  return value === "on" || value === "true" || value === "1";
}

export function optInt(value: FormDataEntryValue | null | undefined): number | undefined {
  const text = str(value).trim();
  if (!text) return undefined;
  const number = Number(text);
  return Number.isFinite(number) ? Math.trunc(number) : undefined;
}

export function strArray(value: FormDataEntryValue[]): string[] {
  return value.filter((item): item is string => typeof item === "string");
}
