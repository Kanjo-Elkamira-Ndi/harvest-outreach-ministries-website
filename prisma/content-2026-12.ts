/**
 * Applies the Harvest Tribe Global content guide (v1.0, 02 Dec 2026) to an
 * existing database. Fresh databases get it from `npm run db:seed`.
 *
 *   npx tsx prisma/content-2026-12.ts
 *
 * Overwrites the guide-managed rows (branches, the December event, banner,
 * slides). Run it before administrators begin editing that content.
 */
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { createDriverAdapter } from "../src/server/db/adapter";
import { applyContentGuide } from "./content";

const db = new PrismaClient({ adapter: createDriverAdapter(process.env.DATABASE_URL!) });

applyContentGuide(db, console.log)
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
