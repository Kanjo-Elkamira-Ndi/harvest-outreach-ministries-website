/**
 * Helpers for reading admin list filters from searchParams. Values are always
 * trimmed and bounded so a crafted URL cannot ask the database for huge pages.
 */

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function textParam(params: RawSearchParams, key: string, max = 120): string {
  const raw = params[key];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function intParam(
  params: RawSearchParams,
  key: string,
  { min = 1, max = 1_000_000, fallback = min }: { min?: number; max?: number; fallback?: number } = {},
): number {
  const raw = params[key];
  const value = Number(Array.isArray(raw) ? raw[0] : raw);
  if (!Number.isFinite(value)) return fallback;
  return Math.min(Math.max(Math.trunc(value), min), max);
}

export const PAGE_SIZE = 20;

export function pageParam(params: RawSearchParams, pageSize = PAGE_SIZE) {
  const page = intParam(params, "page", { min: 1, max: 10_000, fallback: 1 });
  return { page, skip: (page - 1) * pageSize, take: pageSize };
}

/** Builds a query string, dropping empty values. */
export function queryHref(path: string, values: Record<string, string | number | undefined | null>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === null || value === "") continue;
    params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

/** A stable subset of the current filters, used for pagination links. */
export function retainedFilters(params: RawSearchParams, keys: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of keys) {
    const value = textParam(params, key);
    if (value) out[key] = value;
  }
  return out;
}
