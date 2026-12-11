import "server-only";
import { db } from "@/server/db/client";
import { requireAdminModule } from "@/server/auth/modules";

export async function getAdminSlides() {
  await requireAdminModule("slides");
  return db.carouselSlide.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    select: {
      id: true,
      headline: true,
      eyebrow: true,
      subtext: true,
      imageDesktopUrl: true,
      imageAlt: true,
      displayOrder: true,
      status: true,
      startsAt: true,
      endsAt: true,
      event: { select: { id: true, title: true } },
    },
  });
}

export async function getAdminSlide(id: string) {
  await requireAdminModule("slides");
  return db.carouselSlide.findUnique({ where: { id } });
}

export async function getSlideEventOptions() {
  await requireAdminModule("slides");
  return db.event.findMany({
    orderBy: [{ startDate: "desc" }],
    select: { id: true, title: true },
  });
}
