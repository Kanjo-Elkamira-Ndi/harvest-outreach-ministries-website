import { getSubscribersForExport } from "@/server/queries/admin/subscribers";
import { csvResponse, toCsv } from "@/server/csv";

/** CSV export of launch sign-ups (FR-64). Protected by the query guard. */
export async function GET() {
  const rows = await getSubscribersForExport();
  const csv = toCsv([
    ["Name", "Email", "WhatsApp", "Branch", "City", "Signed up"],
    ...rows.map((row) => [
      row.name,
      row.email,
      row.whatsapp,
      row.branch.name,
      row.branch.city,
      row.createdAt,
    ]),
  ]);
  return csvResponse(`launch-signups-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
