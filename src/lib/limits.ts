import "server-only";
import { createHmac } from "node:crypto";
import { lt, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { rateLimits } from "@/db/schema";

/** A keyed hash, so addresses and codes are never stored as they are */
export const secretHash = (text: string) =>
    createHmac("sha256", process.env.FIREBASE_ADMIN_PRIVATE_KEY || "local-only").update(text).digest("hex");

export const visitor = (request: Request) =>
    secretHash(request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown").slice(0, 32);

/** Adds one, and says whether this key is still inside its limit */
export async function allow(key: string, max: number, seconds: number): Promise<boolean> {
    const db = getDb();
    const resetAt = new Date(Date.now() + seconds * 1000);
    const [row] = await db
        .insert(rateLimits)
        .values({ key, count: 1, resetAt })
        .onConflictDoUpdate({
            target: rateLimits.key,
            set: {
                count: sql`case when ${rateLimits.resetAt} < now() then 1 else ${rateLimits.count} + 1 end`,
                resetAt: sql`case when ${rateLimits.resetAt} < now() then excluded.reset_at else ${rateLimits.resetAt} end`,
            },
        })
        .returning({ count: rateLimits.count });
    if (Math.random() < 0.02) await db.delete(rateLimits).where(lt(rateLimits.resetAt, new Date()));
    return row.count <= max;
}
