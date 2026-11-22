import "server-only";
import { db } from "@/server/db/client";

/**
 * Fixed-window rate limiter backed by Postgres (rate_limit_buckets), so it
 * holds across serverless instances without Redis. One atomic upsert per
 * check: concurrent requests cannot both slip under the limit.
 */

export type RateLimitResult = { ok: boolean; remaining: number; resetAt: Date };

export async function rateLimit(key: string, limit: number, windowMs: number): Promise<RateLimitResult> {
  const windowSeconds = Math.ceil(windowMs / 1000);
  const rows = await db.$queryRaw<{ count: number; reset_at: Date }[]>`
    INSERT INTO rate_limit_buckets (key, count, reset_at)
    VALUES (${key}, 1, now() + make_interval(secs => ${windowSeconds}))
    ON CONFLICT (key) DO UPDATE SET
      count = CASE WHEN rate_limit_buckets.reset_at <= now() THEN 1 ELSE rate_limit_buckets.count + 1 END,
      reset_at = CASE WHEN rate_limit_buckets.reset_at <= now()
                      THEN now() + make_interval(secs => ${windowSeconds})
                      ELSE rate_limit_buckets.reset_at END
    RETURNING count, reset_at`;
  const { count, reset_at } = rows[0];
  return { ok: count <= limit, remaining: Math.max(limit - count, 0), resetAt: reset_at };
}

/** Clears a bucket, e.g. the per-account login counter after a successful sign-in. */
export async function resetRateLimit(key: string) {
  await db.rateLimitBucket.deleteMany({ where: { key } });
}

/** Housekeeping for stale buckets. */
export async function purgeExpiredBuckets() {
  await db.rateLimitBucket.deleteMany({ where: { resetAt: { lt: new Date() } } });
}
