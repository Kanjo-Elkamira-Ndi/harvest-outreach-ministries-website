/**
 * Applies the first batch of official photography (media team, November 2026)
 * to an existing database. Fresh databases get it from `npm run db:seed`.
 *
 *   npx tsx prisma/media-2026-11.ts
 *
 * Idempotent; never overwrites images an administrator has changed.
 */
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { createDriverAdapter } from "../src/server/db/adapter";
import { applyMedia } from "./media";

const db = new PrismaClient({ adapter: createDriverAdapter(process.env.DATABASE_URL!) });

applyMedia(db, console.log)
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
