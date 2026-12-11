import { Suspense } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { authorizeAdminModule } from "@/server/auth/modules";
import { getAdminSubscribers } from "@/server/queries/admin/subscribers";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminTable, EmptyState } from "@/components/admin/admin-table";
import { Pagination } from "@/components/admin/pagination";
import { Button } from "@/components/ui/button";
import { intParam, queryHref } from "@/lib/search-params";

export const metadata = { title: "Launch sign-ups" };

const PAGE_SIZE = 50;

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Douala",
});

export default function SubscribersPage({ searchParams }: PageProps<"/admin/subscribers">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<ListSkeleton />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/subscribers">["searchParams"] }) {
  const { allowed } = await authorizeAdminModule("subscribers");
  if (!allowed) return <AccessDenied area="launch sign-ups" />;

  const params = await searchParams;
  const page = intParam(params, "page", { min: 1, max: 10_000, fallback: 1 });
  const { rows, total, pageCount } = await getAdminSubscribers({ page, pageSize: PAGE_SIZE });

  return (
    <>
      <AdminPageHeader
        title="Launch sign-ups"
        description="People who asked to be notified when a branch opens."
      >
        <Button asChild variant="outline">
          <Link href="/admin/subscribers/export">
            <Download aria-hidden /> Export CSV
          </Link>
        </Button>
      </AdminPageHeader>

      <p className="mb-3 text-sm text-stone">
        {total} sign-up{total === 1 ? "" : "s"}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          title="No launch sign-ups yet"
          description="Visitors who ask to be notified about a coming branch will appear here."
        />
      ) : (
        <AdminTable
          caption="Launch sign-ups"
          columns={[
            { label: "Person" },
            { label: "Branch" },
            { label: "Contact" },
            { label: "Signed up" },
          ]}
        >
          {rows.map((row) => (
            <tr key={row.id} className="align-top hover:bg-muted/40">
              <td className="px-4 py-4 font-medium text-charcoal">{row.name ?? "—"}</td>
              <td className="px-4 py-4 text-stone">
                {row.branch.name}
                <p className="text-xs">{row.branch.city}</p>
              </td>
              <td className="px-4 py-4 text-stone">
                {row.email ? (
                  <a href={`mailto:${row.email}`} className="break-all text-royal hover:underline">
                    {row.email}
                  </a>
                ) : null}
                {row.whatsapp ? (
                  <a href={`tel:${row.whatsapp}`} className="block text-royal hover:underline">
                    {row.whatsapp}
                  </a>
                ) : null}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-stone">{dateTime.format(row.createdAt)}</td>
            </tr>
          ))}
        </AdminTable>
      )}

      <Pagination
        page={page}
        pageCount={pageCount}
        hrefForPage={(value) => queryHref("/admin/subscribers", { page: value })}
      />
    </>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading sign-ups">
      <div className="mb-8 h-14 w-72 animate-pulse rounded bg-white" />
      <div className="h-80 animate-pulse rounded-lg bg-white" />
    </div>
  );
}
