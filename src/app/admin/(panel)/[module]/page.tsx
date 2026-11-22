import { Suspense } from "react";
import { notFound } from "next/navigation";
import { adminModules } from "@/config/admin-navigation";
import { adminIcons } from "@/components/admin/admin-icons";
import { AccessDenied } from "@/components/admin/access-denied";
import { authorizePage } from "@/server/auth/dal";

export function generateStaticParams() {
  return adminModules.map((m) => ({ module: m.slug }));
}

export default function AdminModulePage({ params }: PageProps<"/admin/[module]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-64 max-w-6xl animate-pulse rounded-lg bg-white" />}>
      <ModulePlaceholder params={params} />
    </Suspense>
  );
}

async function ModulePlaceholder({ params }: { params: PageProps<"/admin/[module]">["params"] }) {
  const { module } = await params;
  const mod = adminModules.find((m) => m.slug === module);
  if (!mod) notFound();
  // Authorization is enforced here, not just by hiding sidebar links.
  const { allowed } = await authorizePage(mod.roles);
  if (!allowed) return <AccessDenied area={mod.label.toLowerCase()} />;
  const Icon = adminIcons[mod.icon];
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-display-sm text-kingdom">{mod.label}</h1>
      <div className="mt-8 grid place-items-center rounded-lg border border-dashed bg-white px-6 py-20 text-center">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-royal-100 text-royal">
          <Icon className="size-6" aria-hidden />
        </span>
        <p className="mt-4 font-display text-2xl font-semibold text-kingdom">Scheduled for Phase 4</p>
        <p className="mt-2 max-w-md text-stone">
          Listing, search, create, edit and delete for {mod.label.toLowerCase()} ({mod.srs}) will be built in the
          administration phase.
        </p>
      </div>
    </div>
  );
}
