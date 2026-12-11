"use server";

import { redirect } from "next/navigation";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";
import { invalidateUserSessions } from "@/server/auth/session";
import { hashPassword } from "@/server/auth/password";
import { fieldErrors, type FormState } from "@/lib/form-state";
import { bool, str } from "@/lib/form-data";
import {
  userCreateSchema,
  userPasswordSchema,
  userUpdateSchema,
  type UserCreateValues,
} from "@/schemas/admin/user";

type UserField = keyof UserCreateValues | "confirmPassword" | "isActive";

async function emailTaken(email: string, exceptId?: string) {
  const existing = await db.user.findUnique({ where: { email }, select: { id: true } });
  return Boolean(existing && existing.id !== exceptId);
}

async function lastSuperAdminWouldBeLost(userId: string) {
  const target = await db.user.findUnique({ where: { id: userId }, select: { role: true, isActive: true } });
  if (!target || target.role !== "SUPER_ADMIN" || !target.isActive) return false;
  const others = await db.user.count({
    where: { role: "SUPER_ADMIN", isActive: true, id: { not: userId } },
  });
  return others === 0;
}

export async function createUser(
  _prev: FormState<UserField>,
  formData: FormData,
): Promise<FormState<UserField>> {
  await requireAdminModule("users");
  const parsed = userCreateSchema.safeParse({
    fullName: str(formData.get("fullName")),
    email: str(formData.get("email")),
    role: str(formData.get("role")),
    password: str(formData.get("password")),
    mustChangePassword: bool(formData.get("mustChangePassword")),
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<UserField>(parsed.error.issues) };
  }
  if (await emailTaken(parsed.data.email)) {
    return { status: "error", fieldErrors: { email: "An account with that email already exists." } };
  }

  const created = await db.user.create({
    data: {
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      role: parsed.data.role,
      passwordHash: await hashPassword(parsed.data.password),
      mustChangePassword: parsed.data.mustChangePassword,
    },
    select: { id: true },
  });
  redirect(`/admin/users/${created.id}?saved=created`);
}

export async function updateUser(
  _prev: FormState<UserField>,
  formData: FormData,
): Promise<FormState<UserField>> {
  const actor = await requireAdminModule("users");
  const id = str(formData.get("id"));
  const existing = await db.user.findUnique({
    where: { id },
    select: { id: true, role: true, isActive: true },
  });
  if (!existing) return { status: "error", message: "That account no longer exists." };

  const parsed = userUpdateSchema.safeParse({
    fullName: str(formData.get("fullName")),
    email: str(formData.get("email")),
    role: str(formData.get("role")),
    isActive: bool(formData.get("isActive")),
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<UserField>(parsed.error.issues) };
  }

  if (id === actor.id && (!parsed.data.isActive || parsed.data.role !== existing.role)) {
    return {
      status: "error",
      message: "You cannot deactivate yourself or change your own role. Ask another super administrator.",
    };
  }
  if (
    existing.role === "SUPER_ADMIN" &&
    existing.isActive &&
    (parsed.data.role !== "SUPER_ADMIN" || !parsed.data.isActive) &&
    (await lastSuperAdminWouldBeLost(id))
  ) {
    return { status: "error", message: "Keep at least one active super administrator." };
  }
  if (await emailTaken(parsed.data.email, id)) {
    return { status: "error", fieldErrors: { email: "Another account already uses that email." } };
  }

  await db.user.update({
    where: { id },
    data: {
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      role: parsed.data.role,
      isActive: parsed.data.isActive,
    },
  });

  if (parsed.data.role !== existing.role || parsed.data.isActive !== existing.isActive) {
    await invalidateUserSessions(id);
  }
  redirect(`/admin/users/${id}?saved=updated`);
}

export async function resetUserPassword(
  _prev: FormState<"password" | "confirmPassword">,
  formData: FormData,
): Promise<FormState<"password" | "confirmPassword">> {
  const actor = await requireAdminModule("users");
  const id = str(formData.get("id"));
  if (id === actor.id) {
    return { status: "error", message: "Use Account & password to change your own password." };
  }
  const parsed = userPasswordSchema.safeParse({
    password: str(formData.get("password")),
    confirmPassword: str(formData.get("confirmPassword")),
  });
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: fieldErrors<"password" | "confirmPassword">(parsed.error.issues),
    };
  }
  const existing = await db.user.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return { status: "error", message: "That account no longer exists." };

  await db.user.update({
    where: { id },
    data: { passwordHash: await hashPassword(parsed.data.password), mustChangePassword: true },
  });
  await invalidateUserSessions(id);
  redirect(`/admin/users/${id}?saved=password`);
}
