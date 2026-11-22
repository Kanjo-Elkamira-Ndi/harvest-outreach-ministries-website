"use client";

import { useActionState, useEffect, startTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { changePassword } from "@/server/actions/auth";
import { changePasswordSchema, type ChangePasswordInput, type FormState } from "@/schemas/auth";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/forms/form-field";
import { PasswordInput } from "@/components/forms/password-input";
import { FormAlert } from "@/components/forms/form-alert";

type Field = keyof ChangePasswordInput;
const initial: FormState<Field> = { status: "idle" };

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  const form = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  useEffect(() => {
    if (state.status === "success") {
      form.reset();
      toast.success("Password changed", { description: "Other devices have been signed out." });
    }
  }, [state, form]);

  const onSubmit = form.handleSubmit((values) => {
    const fd = new FormData();
    for (const [k, v] of Object.entries(values)) fd.set(k, v);
    startTransition(() => action(fd));
  });

  const err = (f: Field) => form.formState.errors[f]?.message ?? state.fieldErrors?.[f];

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="max-w-md space-y-6">
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      <FormField label="Current password" error={err("currentPassword")}>
        {(a11y) => <PasswordInput {...a11y} {...form.register("currentPassword")} autoComplete="current-password" />}
      </FormField>
      <FormField label="New password" hint="At least 12 characters. A short phrase is easier to remember." error={err("newPassword")}>
        {(a11y) => <PasswordInput {...a11y} {...form.register("newPassword")} autoComplete="new-password" />}
      </FormField>
      <FormField label="Confirm new password" error={err("confirmPassword")}>
        {(a11y) => <PasswordInput {...a11y} {...form.register("confirmPassword")} autoComplete="new-password" />}
      </FormField>

      <Button type="submit" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Changing password…
          </>
        ) : (
          "Change password"
        )}
      </Button>
    </form>
  );
}
