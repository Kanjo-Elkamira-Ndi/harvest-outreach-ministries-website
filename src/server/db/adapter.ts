import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaPg } from "@prisma/adapter-pg";

/**
 * Picks the Prisma driver adapter from the connection string, so switching
 * database providers stays a configuration change (docs/ARCHITECTURE.md):
 *   • *.neon.tech → Neon serverless driver (WebSockets; Vercel-friendly)
 *   • anything else (local Docker, Supabase, plain Postgres) → node-postgres
 *
 * No `server-only` import: prisma/seed.ts and data scripts share it.
 */
export function createDriverAdapter(connectionString: string) {
  const host = (() => {
    try {
      return new URL(connectionString).hostname;
    } catch {
      return "";
    }
  })();
  if (host.endsWith(".neon.tech")) {
    return new PrismaNeon({ connectionString, connectionTimeoutMillis: 15_000 });
  }
  return new PrismaPg({ connectionString });
}
