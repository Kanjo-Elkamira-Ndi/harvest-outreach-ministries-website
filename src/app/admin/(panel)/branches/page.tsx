import { Suspense } from "react";
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminBranches } from "@/server/queries/admin/branches";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { BRANCH_STATUS_LABELS, BRANCH_STATUS_TONE } from "@/config/admin-labels";
import { countryName } from "@/lib/dates";

export const metadata = { title: "Branches & services" };

export default function BranchesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("branches");
  if (!allowed) return <AccessDenied area="branches and services" />;
  const rows = await getAdminBranches();

  return (
    <>
      <AdminPageHeader
        title="Branches & services"
        description="Locations, service schedules and launch information shown on Our Branches."
      >
        <Button asChild>
          <Link href="/admin/branches/new">
            <Plus aria-hidden /> New branch
          </Link>
        </Button>
      </AdminPageHeader>

      {rows.length === 0 ? (
        <EmptyState title="No branches yet" description="Add the first branch and its weekly services.">
          <Button asChild size="sm">
            <Link href="/admin/branches/new">Create a branch</Link>
          </Button>
        </EmptyState>
      ) : (
        <AdminTable
          caption="Branches"
          columns={[
            { label: "Branch" },
            { label: "Location" },
            { label: "Services" },
            { label: "Order" },
            { label: "Status" },
            { label: "Actions", className: "text-right" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4">
                <Link href={`/admin/branches/${row.id}`} className="font-semibold text-kingdom hover:text-royal">
                  {row.name}
                </Link>
                {row.isHeadquarters ? <p className="text-xs font-semibold text-gold-deep">Headquarters</p> : null}
              </td>
              <td className="px-4 py-4 text-stone">
                <p>{row.city}</p>
                <p className="text-xs">{countryName(row.countryCode)}</p>
              </td>
              <td className="px-4 py-4 text-stone">{row._count.services}</td>
              <td className="px-4 py-4 text-stone tabular-nums">{row.displayOrder}</td>
              <td className="px-4 py-4">
                <StatusBadge tone={BRANCH_STATUS_TONE[row.status]}>{BRANCH_STATUS_LABELS[row.status]}</StatusBadge>
              </td>
              <td className="px-4 py-4">
                <div className="flex justify-end">
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${row.name}`}>
                    <Link href={`/admin/branches/${row.id}`}>
                      <Pencil aria-hidden />
                    </Link>
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading branches">
      <div className="mb-8 h-14 w-80 animate-pulse rounded bg-white" />
      <div className="h-96 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
