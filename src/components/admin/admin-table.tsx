import { Inbox } from "lucide-react";

export function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid place-items-center rounded-lg border border-dashed bg-white px-6 py-16 text-center">
      <span className="inline-flex size-11 items-center justify-center rounded-full bg-royal-100 text-royal">
        <Inbox className="size-5" aria-hidden />
      </span>
      <p className="mt-4 font-display text-xl font-semibold text-kingdom">{title}</p>
      {description ? <p className="mt-1 max-w-md text-sm text-stone">{description}</p> : null}
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}

/** Table wrapper with horizontal scroll on small screens. */
export function AdminTable({
  columns,
  children,
  caption,
}: {
  columns: { label: string; className?: string }[];
  children: React.ReactNode;
  caption?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white">
      <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b bg-muted/60">
            {columns.map((column) => (
              <th
                key={column.label}
                scope="col"
                className={`px-4 py-3 text-xs font-semibold tracking-wide text-stone uppercase ${column.className ?? ""}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline">{children}</tbody>
      </table>
    </div>
  );
}
