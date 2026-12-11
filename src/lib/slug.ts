/** URL-safe slug from a title (accent-stripped, lower-case, hyphenated). */
export function slugify(input: string, max = 120): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
}

/** Appends -2, -3… until `isFree` accepts the candidate. */
export async function uniqueSlug(
  base: string,
  isFree: (candidate: string) => Promise<boolean>,
  max = 120,
): Promise<string> {
  const root = slugify(base, max) || "item";
  if (await isFree(root)) return root;
  for (let n = 2; n < 100; n++) {
    const suffix = `-${n}`;
    const candidate = `${root.slice(0, max - suffix.length)}${suffix}`;
    if (await isFree(candidate)) return candidate;
  }
  return `${root.slice(0, max - 9)}-${Date.now().toString(36)}`;
}
