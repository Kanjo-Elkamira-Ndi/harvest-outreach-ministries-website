import type { ZodError } from "zod";

/** Uniform result shape returned by form Server Actions. */
export type FormState<Field extends string = string> = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Partial<Record<Field, string>>;
};

/** Result shape for small, non-field actions (delete, publish, archive…). */
export type ActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};

export const idleAction: ActionState = { status: "idle" };

/** First message per field, matching the shape the client forms expect. */
export function fieldErrors<Field extends string>(
  issues: ZodError["issues"],
): Partial<Record<Field, string>> {
  const out: Partial<Record<Field, string>> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "") as Field;
    if (!key) continue;
    out[key] ??= issue.message;
  }
  return out;
}

/** Normalises unexpected service errors into a safe message for the UI. */
export function failure<Field extends string = string>(message: string): FormState<Field> {
  return { status: "error", message };
}
