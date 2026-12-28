import { after, NextResponse } from "next/server";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { emailOwner, escapeHtml } from "@/lib/email";
import { fail, readJson, sameOrigin, str } from "@/lib/http";
import { allow, visitor } from "@/lib/limits";

export async function POST(request: Request) {
    if (!sameOrigin(request)) return fail("Not allowed.", 403);
    const body = await readJson(request, 20_000);
    if (!body) return fail("Please fill in the form again.");
    // People never see this field. Robots fill it in, and get a polite nothing.
    if (str(body.website, 200)) return NextResponse.json({ success: true });
    const name = str(body.name, 80);
    const email = str(body.email, 120);
    const purpose = str(body.purpose, 40) || "General";
    const message = str(body.message, 1500);
    if (!name || message.length < 5) return fail("Please add your name and a short message.");
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)) return fail("Please check the email address.");
    try {
        if (!(await allow(`contact:${visitor(request)}`, 5, 3600)))
            return fail("You have sent several messages already. Please try again in an hour.", 429);
        await getDb().insert(messages).values({ name, email, purpose, message });
    } catch (error) {
        console.error("Contact form failed:", error);
        return fail("The message could not be saved. Please write to me by email instead.", 500);
    }
    after(() =>
        emailOwner(
            `Portfolio message: ${purpose}`,
            `<p><b>${escapeHtml(name)}</b> (${escapeHtml(email)})</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
            email
        ).catch((error) => console.error("Email notice failed:", error))
    );
    return NextResponse.json({ success: true });
}
