import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { passwordResetOtps } from "@/db/schema";
import { ownerEmail } from "@/lib/auth";
import { emailOwner } from "@/lib/email";
import { fail, readJson, sameOrigin, str } from "@/lib/http";
import { allow, secretHash, visitor } from "@/lib/limits";

export async function POST(request: Request) {
    if (!sameOrigin(request)) return fail("Not allowed.", 403);
    const email = str((await readJson(request, 1_000))?.email, 120).toLowerCase();
    if (!email) return fail("Email is required");
    try {
        if (!(await allow(`forgot:${visitor(request)}`, 5, 3600)) || !(await allow("forgot:all", 10, 3600)))
            return fail("Too many tries. Please wait an hour.", 429);
        // A code goes only to the owner. Anyone else gets the same answer, so nothing leaks.
        if (email === ownerEmail()) {
            const code = randomInt(0, 1_000_000).toString().padStart(6, "0");
            await getDb().insert(passwordResetOtps).values({
                email,
                otp: secretHash(`${email}:${code}`),
                expiresAt: new Date(Date.now() + 10 * 60 * 1000),
            });
            await emailOwner(
                "Your admin password code",
                `<p>Your code is <strong>${code}</strong>. It works for 10 minutes.</p><p>If you did not ask for it, you can ignore this email.</p>`
            );
        }
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Forgot password failed:", error);
        return fail("Something went wrong", 500);
    }
}
