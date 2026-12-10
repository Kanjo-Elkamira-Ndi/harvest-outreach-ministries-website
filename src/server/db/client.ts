import "server-only";
import { PrismaClient } from "@/generated/prisma/client";
import { createDriverAdapter } from "./adapter";

/**
 * Single Prisma client for the server. The driver follows DATABASE_URL
 * (Neon in production, node-postgres locally) — see ./adapter.ts.
 *
 * Neon's compute can briefly drop WebSockets while it wakes or scales, so
 * transient failures are retried once at the query layer. The `globalThis`
 * cache prevents connection storms during hot reload.
 */
function isTransient(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const e = error as {
    code?: unknown;
    message?: unknown;
    type?: unknown;
    constructor?: { name?: unknown };
  };
  if (typeof e.code === "string" && ["ETIMEDOUT", "ECONNRESET", "EPIPE"].includes(e.code)) {
    return true;
  }
  // @neondatabase/serverless reports WebSocket failures as a bare ErrorEvent,
  // sometimes wrapped as a plain Error whose message is "[object ErrorEvent]".
  if (e.type === "error" || e.constructor?.name === "ErrorEvent") return true;
  if (String(error).includes("ErrorEvent")) return true;
  const message = typeof e.message === "string" ? e.message : "";
  return /timeout|timed out|connection|websocket|closed|unavailable/i.test(message);
}

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Copy .env.example to .env.");
  }
  const adapter = createDriverAdapter(connectionString);
  const client = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

  return client.$extends({
    name: "neon-retry",
    query: {
      async $allOperations({ args, query }) {
        let lastError: unknown;
        for (let attempt = 0; attempt < 4; attempt++) {
          try {
            return await query(args);
          } catch (error) {
            lastError = error;
            if (!isTransient(error) || attempt === 3) throw error;
            await new Promise((resolve) => setTimeout(resolve, 200 * (attempt + 1)));
          }
        }
        throw lastError;
      },
    },
  });
}

type DbClient = ReturnType<typeof createClient>;
const globalForPrisma = globalThis as unknown as { prisma?: DbClient };

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
