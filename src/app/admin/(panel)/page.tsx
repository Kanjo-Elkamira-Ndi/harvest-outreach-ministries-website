import { Suspense } from "react";
import Link from "next/link";
import { getDashboardTiles } from "@/server/queries/admin-dashboard";
import { getCurrentUser } from "@/server/auth/dal";

export const metadata = { title: "Dashboard" };

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<HeadingSkeleton />}>
        <Greeting />
      </Suspense>
      <div className="mt-8">
        <Suspense fallback={<StatsSkeleton />}>
          <Stats />
        </Suspense>
      </div>
    </div>
  );
}

async function Greeting() {
  const user = await getCurrentUser();
  const first = user?.fullName.split(" ")[0];
  return (
    <>
      <h1 className="font-display text-display-sm text-kingdom">{first ? `Welcome, ${first}` : "Dashboard"}</h1>
      <p className="mt-1 text-stone">An overview of the website’s content and submissions.</p>
    </>
  );
}

async function Stats() {
  const tiles = await getDashboardTiles();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {tiles.map((t) => (
        <li key={t.label}>
          <Link
            href={t.href}
            className="block rounded-lg border bg-white p-5 shadow-soft transition-shadow hover:shadow-lift"
          >
            <p className="text-sm font-medium text-stone">{t.label}</p>
            <p className="mt-2 font-display text-4xl font-semibold text-kingdom lining-nums tabular-nums">{t.value}</p>
            <p className="mt-1 text-xs text-stone">{t.note}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function HeadingSkeleton() {
  return <div className="h-14 w-72 animate-pulse rounded bg-white" aria-hidden />;
}

function StatsSkeleton() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Loading statistics">
      {Array.from({ length: 3 }).map((_, i) => (
        <li key={i} className="h-[118px] animate-pulse rounded-lg border bg-white" />
      ))}
    </ul>
  );
}
