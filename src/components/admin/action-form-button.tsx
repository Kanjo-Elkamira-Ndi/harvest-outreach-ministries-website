"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { idleAction, type ActionState } from "@/lib/form-state";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";

type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

/**
 * Small POST form for one-click admin actions (publish, archive, delete…).
 * Confirmation happens in the browser; the Server Action re-checks the role
 * and the record's state regardless.
 */
export function ActionFormButton({
  action,
  fields,
  label,
  pendingLabel,
  confirm,
  variant = "outline",
  size = "sm",
  icon,
  className,
}: {
  action: Action;
  fields?: Record<string, string>;
  label: string;
  pendingLabel?: string;
  confirm?: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  icon?: React.ReactNode;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleAction);

  return (
    <form
      action={formAction}
      className={`inline-flex flex-col items-start gap-1 ${className ?? ""}`}
      onSubmit={(event) => {
        if (confirm && !window.confirm(confirm)) event.preventDefault();
      }}
    >
      {fields
        ? Object.entries(fields).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))
        : null}
      <Button type="submit" variant={variant} size={size} disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : icon}
        {pending ? (pendingLabel ?? "Working…") : label}
      </Button>
      {state.status === "error" && state.message ? (
        <p role="alert" className="max-w-56 text-xs font-medium text-destructive">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
