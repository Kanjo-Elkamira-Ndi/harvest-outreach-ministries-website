import "server-only";
import { headers } from "next/headers";

/**
 * Best-effort client IP for rate limiting. On Vercel and most reverse proxies
 * the left-most X-Forwarded-For entry is the client. Never used for auth.
 */
export async function clientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip") || "unknown";
}

export async function userAgent(): Promise<string | null> {
  return (await headers()).get("user-agent");
}
