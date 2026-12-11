import { z } from "zod";
import { requiredText } from "./common";

export const userCreateSchema = z.object({
  fullName: requiredText("Full name", 120, 2),
  email: z
    .string()
    .trim()
    .min(1, "Enter an email address.")
    .max(254)
    .pipe(z.email("Enter a valid email address."))
    .transform((value) => value.toLowerCase()),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR"]),
  password: z.string().min(12, "Use at least 12 characters.").max(128, "Use 128 characters or fewer."),
  mustChangePassword: z.boolean(),
});
export type UserCreateValues = z.infer<typeof userCreateSchema>;

export const userUpdateSchema = z.object({
  fullName: requiredText("Full name", 120, 2),
  email: z
    .string()
    .trim()
    .min(1, "Enter an email address.")
    .max(254)
    .pipe(z.email("Enter a valid email address."))
    .transform((value) => value.toLowerCase()),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR"]),
  isActive: z.boolean(),
});
export type UserUpdateValues = z.infer<typeof userUpdateSchema>;

export const userPasswordSchema = z
  .object({
    password: z.string().min(12, "Use at least 12 characters.").max(128, "Use 128 characters or fewer."),
    confirmPassword: z.string().min(1, "Confirm the new password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "The passwords don’t match.",
  });
export type UserPasswordValues = z.infer<typeof userPasswordSchema>;
