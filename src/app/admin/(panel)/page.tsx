import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { db } from "@/server/db/client";
import { churchToday } from "@/lib/dates";

export const metadata = { title: "Dashboard" };

async function Stats() {
  await connection();
  const today = churchToday();
  const [published, upcoming, registrations, newMessages, activeSlides, branches] = await Promise.all([
    db.event.count({ where: { status: "PUBLISHED" } }),
    db.event.count({ where: { status: "PUBLISHED", OR: [{ endDate: null }, { endDate: { gte: today } }] } }),
    db.registration.count(),
    db.contactMessage.count({ where: { status: "NEW" } }),
    db.carouselSlide.count({ where: { status: "ACTIVE" } }),
    db.branch.count({ where: { status: "ACTIVE" } }),
  ]);
  const tiles = [
    { label: "Upcoming events", value: upcoming, note: `${published} published in total`, href: "/admin/events" },
    { label: "Registrations", value: registrations, note: "All programmes", href: "/admin/registrations" },
    { label: "New messages", value: newMessages, note: "Awaiting a reply", href: "/admin/messages" },
    { label: "Active slides", value: activeSlides, note: `${branches} active branches`, href: "/admin/slides" },
  ];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {tiles.map((t) => (
        <li key={t.label}>
          <Link href={t.href} className="block rounded-lg border bg-white p-5 shadow-soft transition-shadow hover:shadow-lift">
            <p className="text-sm font-medium text-stone">{t.label}</p>
            <p className="mt-2 font-display text-4xl font-semibold text-kingdom lining-nums tabular-nums">{t.value}</p>
            <p className="mt-1 text-xs text-stone">{t.note}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function StatsSkeleton() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true" aria-label="Loading statistics">
      {Array.from({ length: 4 }).map((_, i) => (
        <li key={i} className="h-[118px] animate-pulse rounded-lg border bg-white" />
      ))}
    </ul>
  );
}

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-display-sm text-kingdom">Dashboard</h1>
      <p className="mt-1 text-stone">An overview of the website’s content and submissions.</p>
      <div className="mt-8">
        <Suspense fallback={<StatsSkeleton />}>
          <Stats />
        </Suspense>
      </div>
    </div>
  );
}
