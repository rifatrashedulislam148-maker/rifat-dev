import { NextResponse } from "next/server";
import { endSession, ownerEmail, startSession } from "@/lib/auth";
import { fail, readJson, sameOrigin, str } from "@/lib/http";

export async function POST(request: Request) {
    if (!sameOrigin(request)) return fail("Not allowed.", 403);
    if (!ownerEmail()) return fail("ADMIN_EMAIL is not set on the server.", 503);
    const idToken = str((await readJson(request, 10_000))?.idToken, 8_000);
    try {
        if (idToken && (await startSession(idToken))) return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Sign-in check failed:", error);
    }
    return fail("This account cannot open the admin area.", 403);
}

export async function DELETE(request: Request) {
    if (!sameOrigin(request)) return fail("Not allowed.", 403);
    await endSession(new URL(request.url).searchParams.has("all"));
    return NextResponse.json({ success: true });
}
