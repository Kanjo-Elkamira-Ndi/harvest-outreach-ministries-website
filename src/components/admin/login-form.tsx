"use client";

import { useActionState, useEffect, useRef, startTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { login } from "@/server/actions/auth";
import { loginSchema, type FormState, type LoginInput } from "@/schemas/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/forms/form-field";
import { PasswordInput } from "@/components/forms/password-input";
import { FormAlert } from "@/components/forms/form-alert";

const initial: FormState<"email" | "password"> = { status: "idle" };

/**
 * Sign-in form. Client-side validation (React Hook Form + the shared Zod
 * schema) gives instant feedback; the Server Action re-validates and is the
 * authority. Without JavaScript the form posts natively to the same action.
 */
export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const [state, action, pending] = useActionState(login, initial);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const alertRef = useRef<HTMLDivElement>(null);

  // After a failed attempt: clear the password and move focus to the message.
  useEffect(() => {
    if (state.status !== "error") return;
    form.resetField("password");
    if (state.message) alertRef.current?.focus();
    else form.setFocus(state.fieldErrors?.email ? "email" : "password");
  }, [state, form]);

  const onSubmit = form.handleSubmit((values) => {
    const fd = new FormData();
    fd.set("email", values.email);
    fd.set("password", values.password);
    if (next) fd.set("next", next);
    startTransition(() => action(fd));
  });

  const errors = form.formState.errors;

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      {next ? <input type="hidden" name="next" value={next} /> : null}

      <div ref={alertRef} tabIndex={-1} className="outline-none empty:hidden">
        {state.status === "error" && state.message ? (
          <FormAlert tone="error">{state.message}</FormAlert>
        ) : notice ? (
          <FormAlert tone="success">{notice}</FormAlert>
        ) : null}
      </div>

      <FormField label="Email address" error={errors.email?.message ?? state.fieldErrors?.email}>
        {(a11y) => (
          <Input
            {...a11y}
            {...form.register("email")}
            type="email"
            autoComplete="username"
            inputMode="email"
            spellCheck={false}
            autoFocus
          />
        )}
      </FormField>

      <FormField label="Password" error={errors.password?.message ?? state.fieldErrors?.password}>
        {(a11y) => <PasswordInput {...a11y} {...form.register("password")} autoComplete="current-password" />}
      </FormField>

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Signing in…
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  );
}
