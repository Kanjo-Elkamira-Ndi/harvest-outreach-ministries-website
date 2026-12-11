import type { AdminFormField } from "@/components/admin/admin-resource-form";
import { ROLE_LABELS } from "@/config/admin-labels";

export function userCreateFields(): AdminFormField[] {
  return [
    {
      name: "fullName",
      label: "Full name",
      section: "Administrator",
      required: true,
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      required: true,
      autoComplete: "email",
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      required: true,
      defaultValue: "EDITOR",
      options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "password",
      label: "Temporary password",
      type: "password",
      required: true,
      autoComplete: "new-password",
      hint: "At least 12 characters. Share it privately; they will choose their own on first sign-in.",
    },
    {
      name: "mustChangePassword",
      label: "Require a password change at first sign-in",
      type: "checkbox",
      defaultValue: true,
    },
  ];
}

export function userEditFields(user?: {
  fullName: string;
  email: string;
  role: keyof typeof ROLE_LABELS;
  isActive: boolean;
}): AdminFormField[] {
  return [
    {
      name: "fullName",
      label: "Full name",
      section: "Administrator",
      required: true,
      autoComplete: "name",
      defaultValue: user?.fullName,
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      required: true,
      autoComplete: "email",
      defaultValue: user?.email,
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      required: true,
      defaultValue: user?.role ?? "EDITOR",
      options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      name: "isActive",
      label: "Account active",
      type: "checkbox",
      hint: "Turning this off signs the administrator out immediately.",
      defaultValue: user?.isActive ?? true,
    },
  ];
}

export function passwordResetFields(): AdminFormField[] {
  return [
    {
      name: "password",
      label: "New temporary password",
      type: "password",
      required: true,
      autoComplete: "new-password",
      hint: "At least 12 characters.",
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: "password",
      required: true,
      autoComplete: "new-password",
    },
  ];
}
