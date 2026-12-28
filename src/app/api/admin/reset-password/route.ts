import { and, desc, eq, gt, lt, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { passwordResetOtps } from "@/db/schema";
import { ownerEmail } from "@/lib/auth";
import { adminAuth } from "@/lib/firebase-admin";
import { fail, readJson, sameOrigin, str } from "@/lib/http";
import { allow, secretHash, visitor } from "@/lib/limits";

const WRONG = "This code is wrong or too old";

export async function POST(request: Request) {
    if (!sameOrigin(request)) return fail("Not allowed.", 403);
    const body = await readJson(request, 2_000);
    const email = str(body?.email, 120).toLowerCase();
    const otp = str(body?.otp, 6);
    const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";
    if (newPassword.length < 10 || newPassword.length > 128) return fail("Use a password of 10 characters or more");
    try {
        if (!(await allow(`reset:${visitor(request)}`, 10, 3600))) return fail("Too many tries. Please wait an hour.", 429);
        if (!email || email !== ownerEmail()) return fail(WRONG);
        const db = getDb();
        const [latest] = await db
            .select({ id: passwordResetOtps.id })
            .from(passwordResetOtps)
            .where(and(eq(passwordResetOtps.email, email), eq(passwordResetOtps.used, false), gt(passwordResetOtps.expiresAt, new Date())))
            .orderBy(desc(passwordResetOtps.id))
            .limit(1);
        if (!latest) return fail(WRONG);
        // Count the try first, in one step, so five wrong codes end it even when sent together
        const [code] = await db
            .update(passwordResetOtps)
            .set({ attempts: sql`${passwordResetOtps.attempts} + 1` })
            .where(and(eq(passwordResetOtps.id, latest.id), lt(passwordResetOtps.attempts, 5), eq(passwordResetOtps.used, false)))
            .returning();
        if (!code || code.otp !== secretHash(`${email}:${otp}`)) return fail(WRONG);
        const user = await adminAuth().getUserByEmail(email);
        await adminAuth().updateUser(user.uid, { password: newPassword });
        await adminAuth().revokeRefreshTokens(user.uid);
        await db.update(passwordResetOtps).set({ used: true }).where(eq(passwordResetOtps.email, email));
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Reset password failed:", error);
        return fail("Something went wrong", 500);
    }
}
