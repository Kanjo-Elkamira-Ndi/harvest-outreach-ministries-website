/**
 * CSV generation for exports. Every cell is quoted and formula-leading values
 * are neutralised so a spreadsheet cannot execute a participant-supplied
 * value as a formula (CSV injection).
 */

export type CsvValue = string | number | boolean | Date | null | undefined;

function cell(value: CsvValue): string {
  let text = value == null ? "" : value instanceof Date ? value.toISOString() : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function toCsv(rows: CsvValue[][]): string {
  // A BOM keeps Excel happy with non-ASCII names (Cameroon/French characters).
  return `\uFEFF${rows.map((row) => row.map(cell).join(",")).join("\r\n")}\r\n`;
}

export function csvResponse(filename: string, csv: string): Response {
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename.replace(/[^a-zA-Z0-9._-]/g, "-")}"`,
      "Cache-Control": "no-store",
    },
  });
}
