import { Suspense } from "react";
import Link from "next/link";
import { Pencil, UserPlus } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminUsers } from "@/server/queries/admin/users";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { ROLE_LABELS } from "@/config/admin-labels";

export const metadata = { title: "Administrators" };

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export default function UsersPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const { allowed } = await authorizeAdminModule("users");
  if (!allowed) return <AccessDenied area="administrator accounts" />;
  const rows = await getAdminUsers();

  return (
    <>
      <AdminPageHeader
        title="Administrators"
        description="Accounts that can sign in to this administration panel."
      >
        <Button asChild>
          <Link href="/admin/users/new">
            <UserPlus aria-hidden /> New administrator
          </Link>
        </Button>
      </AdminPageHeader>

      {rows.length === 0 ? (
        <EmptyState title="No administrator accounts" />
      ) : (
        <AdminTable
          caption="Administrators"
          columns={[
            { label: "Name" },
            { label: "Role" },
            { label: "Status" },
            { label: "Last sign-in" },
            { label: "Actions", className: "text-right" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4">
                <Link href={`/admin/users/${row.id}`} className="font-semibold text-kingdom hover:text-royal">
                  {row.fullName}
                </Link>
                <p className="text-xs break-all text-stone">{row.email}</p>
              </td>
              <td className="px-4 py-4 text-stone">{ROLE_LABELS[row.role]}</td>
              <td className="px-4 py-4">
                <StatusBadge tone={row.isActive ? "success" : "neutral"}>
                  {row.isActive ? "Active" : "Inactive"}
                </StatusBadge>
                {row.mustChangePassword ? (
                  <p className="mt-1 text-xs text-amber-700">Password change pending</p>
                ) : null}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-stone">
                {row.lastLoginAt ? dateTime.format(row.lastLoginAt) : "Never"}
              </td>
              <td className="px-4 py-4">
                <div className="flex justify-end">
                  <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${row.fullName}`}>
                    <Link href={`/admin/users/${row.id}`}>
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
    <div aria-busy="true" aria-label="Loading administrators">
      <div className="mb-8 h-14 w-72 animate-pulse rounded bg-white" />
      <div className="h-80 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
