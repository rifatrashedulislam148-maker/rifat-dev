import "server-only";
import { NextResponse } from "next/server";
import { isMissingTable } from "@/db";
import { getOwner } from "@/lib/auth";

export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** True when the request comes from this site's own pages */
export function sameOrigin(request: Request): boolean {
    const origin = request.headers.get("origin");
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    try {
        return !!origin && new URL(origin).host === host;
    } catch {
        return false;
    }
}

/** Every admin route runs inside this: right page, right person, and a clear error. */
export async function asOwner(request: Request, work: () => Promise<Response>): Promise<Response> {
    if (request.method !== "GET" && !sameOrigin(request)) return fail("This request did not come from the site.", 403);
    if (!(await getOwner())) return fail("Please sign in again.", 401);
    try {
        return await work();
    } catch (error) {
        console.error("Admin route failed:", error);
        return isMissingTable(error)
            ? fail("The new tables are missing. Run: pnpm db:push", 503)
            : fail("Something went wrong. Please try again.", 500);
    }
}

/** Reads JSON, but never more than the limit */
export async function readJson(request: Request, maxBytes: number): Promise<Record<string, unknown> | null> {
    const text = await request.text();
    if (Buffer.byteLength(text) > maxBytes) return null;
    try {
        const value: unknown = JSON.parse(text);
        return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
    } catch {
        return null;
    }
}

export const str = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
