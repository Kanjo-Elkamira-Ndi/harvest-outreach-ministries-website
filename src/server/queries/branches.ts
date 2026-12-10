import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/server/db/client";
import { CacheTags } from "@/server/cache-tags";
import type { Prisma } from "@/generated/prisma/client";

const branchSelect = {
  id: true,
  slug: true,
  name: true,
  location: true,
  address: true,
  city: true,
  countryCode: true,
  timezone: true,
  mapUrl: true,
  contactPhone: true,
  contactEmail: true,
  description: true,
  imageUrl: true,
  expectedLaunch: true,
  isHeadquarters: true,
  tagline: true,
  establishedYear: true,
  status: true,
  services: {
    orderBy: [{ displayOrder: "asc" }, { startTime: "asc" }],
    select: {
      id: true,
      name: true,
      type: true,
      dayOfWeek: true,
      startTime: true,
      endTime: true,
    },
  },
} satisfies Prisma.BranchSelect;

export type BranchWithServices = Prisma.BranchGetPayload<{ select: typeof branchSelect }>;

/**
 * Active branches with their services, ordered for display (FR-55 – FR-58).
 * The headquarters comes first (content guide §4), then branches by country.
 */
export async function getActiveBranches(): Promise<BranchWithServices[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.branches);
  return db.branch.findMany({
    where: { status: "ACTIVE" },
    orderBy: [{ isHeadquarters: "desc" }, { countryCode: "asc" }, { displayOrder: "asc" }],
    select: branchSelect,
  });
}

/** Branches that hold services (everything except the headquarters). */
export function congregations(branches: BranchWithServices[]) {
  return branches.filter((b) => !b.isHeadquarters);
}

/** A single branch by slug. */
export async function getBranchBySlug(slug: string): Promise<BranchWithServices | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CacheTags.branches);
  return db.branch.findUnique({ where: { slug }, select: branchSelect });
}

/** Groups branches by country so the USA can be added without redesign (FR-60). */
export function groupByCountry(branches: BranchWithServices[]) {
  const groups = new Map<string, BranchWithServices[]>();
  for (const b of branches) {
    const list = groups.get(b.countryCode) ?? [];
    list.push(b);
    groups.set(b.countryCode, list);
  }
  return [...groups.entries()].map(([countryCode, items]) => ({ countryCode, branches: items }));
}
