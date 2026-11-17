import "dotenv/config";
import { defineConfig } from "prisma/config";

/**
 * Prisma CLI configuration (migrate, studio, seed).
 *
 * The CLI needs a *direct* (non-pooled) connection for migrations. Neon and
 * Supabase both expose one; set it as DIRECT_URL. Locally it falls back to
 * DATABASE_URL. The running app connects through the driver adapter in
 * src/server/db/client.ts and never reads this file.
 */
const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL (or DIRECT_URL) must be set. See .env.example.");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: { url },
});
