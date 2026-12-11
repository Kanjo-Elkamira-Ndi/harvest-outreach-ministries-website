"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";
import { CacheTags } from "@/server/cache-tags";
import { fieldErrors, type ActionState, type FormState } from "@/lib/form-state";
import { bool, optInt, optStr, str } from "@/lib/form-data";
import { uniqueSlug } from "@/lib/slug";
import {
  branchSchema,
  serviceSchema,
  type BranchField,
  type ServiceField,
} from "@/schemas/admin/branch";

function rawBranch(formData: FormData) {
  return {
    name: str(formData.get("name")),
    slug: optStr(formData.get("slug")),
    location: str(formData.get("location")),
    address: optStr(formData.get("address")),
    city: str(formData.get("city")),
    countryCode: str(formData.get("countryCode")),
    timezone: str(formData.get("timezone")),
    mapUrl: optStr(formData.get("mapUrl")),
    contactPhone: optStr(formData.get("contactPhone")),
    contactEmail: optStr(formData.get("contactEmail")),
    description: optStr(formData.get("description")),
    imageUrl: optStr(formData.get("imageUrl")),
    expectedLaunch: optStr(formData.get("expectedLaunch")),
    isHeadquarters: bool(formData.get("isHeadquarters")),
    tagline: optStr(formData.get("tagline")),
    establishedYear: optInt(formData.get("establishedYear")),
    status: str(formData.get("status")),
    displayOrder: str(formData.get("displayOrder")) || "0",
  };
}

function touch() {
  updateTag(CacheTags.branches);
}

async function slugIsFree(candidate: string, excludeId?: string) {
  const existing = await db.branch.findUnique({ where: { slug: candidate }, select: { id: true } });
  return !existing || existing.id === excludeId;
}

async function headquartersError(isHeadquarters: boolean, excludeId?: string) {
  if (isHeadquarters) return null;
  const others = await db.branch.count({
    where: { isHeadquarters: true, ...(excludeId ? { id: { not: excludeId } } : {}) },
  });
  return others === 0 ? "At least one branch must be the headquarters." : null;
}

export async function createBranch(
  _prev: FormState<BranchField>,
  formData: FormData,
): Promise<FormState<BranchField>> {
  await requireAdminModule("branches");
  const parsed = branchSchema.safeParse(rawBranch(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<BranchField>(parsed.error.issues) };
  }
  const hqError = await headquartersError(parsed.data.isHeadquarters);
  if (hqError) return { status: "error", fieldErrors: { isHeadquarters: hqError } };

  const slug =
    parsed.data.slug ?? (await uniqueSlug(parsed.data.name, (candidate) => slugIsFree(candidate)));
  if (!(await slugIsFree(slug))) {
    return { status: "error", fieldErrors: { slug: "That slug is already used by another branch." } };
  }

  const branch = await db.branch.create({
    data: {
      name: parsed.data.name,
      slug,
      location: parsed.data.location,
      address: parsed.data.address ?? null,
      city: parsed.data.city,
      countryCode: parsed.data.countryCode,
      timezone: parsed.data.timezone,
      mapUrl: parsed.data.mapUrl ?? null,
      contactPhone: parsed.data.contactPhone ?? null,
      contactEmail: parsed.data.contactEmail ?? null,
      description: parsed.data.description ?? null,
      imageUrl: parsed.data.imageUrl ?? null,
      expectedLaunch: parsed.data.expectedLaunch ?? null,
      isHeadquarters: parsed.data.isHeadquarters,
      tagline: parsed.data.tagline ?? null,
      establishedYear: parsed.data.establishedYear ?? null,
      status: parsed.data.status,
      displayOrder: parsed.data.displayOrder,
    },
    select: { id: true },
  });
  if (parsed.data.isHeadquarters) {
    await db.branch.updateMany({ where: { id: { not: branch.id } }, data: { isHeadquarters: false } });
  }
  touch();
  redirect(`/admin/branches/${branch.id}?saved=created`);
}

export async function updateBranch(
  _prev: FormState<BranchField>,
  formData: FormData,
): Promise<FormState<BranchField>> {
  await requireAdminModule("branches");
  const id = str(formData.get("id"));
  const existing = await db.branch.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return { status: "error", message: "That branch no longer exists." };

  const parsed = branchSchema.safeParse(rawBranch(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<BranchField>(parsed.error.issues) };
  }
  const hqError = await headquartersError(parsed.data.isHeadquarters, id);
  if (hqError) return { status: "error", fieldErrors: { isHeadquarters: hqError } };

  const slug =
    parsed.data.slug ?? (await uniqueSlug(parsed.data.name, (candidate) => slugIsFree(candidate, id)));
  if (!(await slugIsFree(slug, id))) {
    return { status: "error", fieldErrors: { slug: "That slug is already used by another branch." } };
  }

  await db.branch.update({
    where: { id },
    data: {
      name: parsed.data.name,
      slug,
      location: parsed.data.location,
      address: parsed.data.address ?? null,
      city: parsed.data.city,
      countryCode: parsed.data.countryCode,
      timezone: parsed.data.timezone,
      mapUrl: parsed.data.mapUrl ?? null,
      contactPhone: parsed.data.contactPhone ?? null,
      contactEmail: parsed.data.contactEmail ?? null,
      description: parsed.data.description ?? null,
      imageUrl: parsed.data.imageUrl ?? null,
      expectedLaunch: parsed.data.expectedLaunch ?? null,
      isHeadquarters: parsed.data.isHeadquarters,
      tagline: parsed.data.tagline ?? null,
      establishedYear: parsed.data.establishedYear ?? null,
      status: parsed.data.status,
      displayOrder: parsed.data.displayOrder,
    },
  });
  if (parsed.data.isHeadquarters) {
    await db.branch.updateMany({ where: { id: { not: id } }, data: { isHeadquarters: false } });
  }
  touch();
  redirect(`/admin/branches/${id}?saved=updated`);
}

export async function deleteBranch(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("branches");
  const id = str(formData.get("id"));
  const branch = await db.branch.findUnique({
    where: { id },
    select: { isHeadquarters: true, _count: { select: { subscribers: true } } },
  });
  if (!branch) return { status: "error", message: "That branch no longer exists." };
  if (branch._count.subscribers > 0) {
    return { status: "error", message: "This branch has launch sign-ups. Keep it, or archive it instead." };
  }
  if (branch.isHeadquarters) {
    const others = await db.branch.count({ where: { isHeadquarters: true, id: { not: id } } });
    if (others === 0) {
      return { status: "error", message: "Mark another branch as headquarters before deleting this one." };
    }
  }
  await db.branch.delete({ where: { id } });
  touch();
  redirect("/admin/branches?deleted=1");
}

// ─── Services ──────────────────────────────────────────────────────────────

function rawService(formData: FormData) {
  return {
    name: str(formData.get("name")),
    type: str(formData.get("type")),
    dayOfWeek: str(formData.get("dayOfWeek")),
    startTime: str(formData.get("startTime")),
    endTime: optStr(formData.get("endTime")),
    displayOrder: str(formData.get("displayOrder")) || "0",
  };
}

async function branchExists(branchId: string) {
  const branch = await db.branch.findUnique({ where: { id: branchId }, select: { id: true } });
  return Boolean(branch);
}

export async function addService(
  _prev: FormState<ServiceField>,
  formData: FormData,
): Promise<FormState<ServiceField>> {
  await requireAdminModule("branches");
  const branchId = str(formData.get("branchId"));
  if (!(await branchExists(branchId))) return { status: "error", message: "That branch no longer exists." };

  const parsed = serviceSchema.safeParse(rawService(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<ServiceField>(parsed.error.issues) };
  }
  await db.service.create({
    data: {
      branchId,
      name: parsed.data.name,
      type: parsed.data.type,
      dayOfWeek: parsed.data.dayOfWeek,
      startTime: parsed.data.startTime,
      endTime: parsed.data.endTime ?? null,
      displayOrder: parsed.data.displayOrder,
    },
  });
  touch();
  redirect(`/admin/branches/${branchId}?saved=service`);
}

export async function updateService(
  _prev: FormState<ServiceField>,
  formData: FormData,
): Promise<FormState<ServiceField>> {
  await requireAdminModule("branches");
  const branchId = str(formData.get("branchId"));
  const id = str(formData.get("id"));
  const existing = await db.service.findFirst({ where: { id, branchId }, select: { id: true } });
  if (!existing) return { status: "error", message: "That service no longer exists." };

  const parsed = serviceSchema.safeParse(rawService(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors<ServiceField>(parsed.error.issues) };
  }
  await db.service.update({
    where: { id },
    data: {
      name: parsed.data.name,
      type: parsed.data.type,
      dayOfWeek: parsed.data.dayOfWeek,
      startTime: parsed.data.startTime,
      endTime: parsed.data.endTime ?? null,
      displayOrder: parsed.data.displayOrder,
    },
  });
  touch();
  redirect(`/admin/branches/${branchId}?saved=service`);
}

export async function deleteService(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("branches");
  const branchId = str(formData.get("branchId"));
  const id = str(formData.get("id"));
  const deleted = await db.service.deleteMany({ where: { id, branchId } });
  if (deleted.count === 0) return { status: "error", message: "That service no longer exists." };
  touch();
  redirect(`/admin/branches/${branchId}?saved=service`);
}

export async function moveService(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminModule("branches");
  const branchId = str(formData.get("branchId"));
  const id = str(formData.get("id"));
  const direction = str(formData.get("direction")) === "up" ? "up" : "down";
  const current = await db.service.findFirst({
    where: { id, branchId },
    select: { id: true, displayOrder: true },
  });
  if (!current) return { status: "error", message: "That service no longer exists." };
  const neighbour = await db.service.findFirst({
    where: {
      branchId,
      displayOrder:
        direction === "up" ? { lt: current.displayOrder } : { gt: current.displayOrder },
    },
    orderBy: { displayOrder: direction === "up" ? "desc" : "asc" },
    select: { id: true, displayOrder: true },
  });
  if (!neighbour) return { status: "success", message: "Already at the edge." };

  await db.$transaction([
    db.service.update({ where: { id: current.id }, data: { displayOrder: neighbour.displayOrder } }),
    db.service.update({ where: { id: neighbour.id }, data: { displayOrder: current.displayOrder } }),
  ]);
  touch();
  redirect(`/admin/branches/${branchId}?saved=service`);
}
