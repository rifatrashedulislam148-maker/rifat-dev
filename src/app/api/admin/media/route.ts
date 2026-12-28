import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { media } from "@/db/schema";
import { asOwner, fail } from "@/lib/http";

const MAX = 4 * 1024 * 1024; // Vercel accepts about 4.5 MB in one request

/** Looks at the first bytes, because a file name or type can lie */
function realType(b: Buffer): string | null {
    if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
    if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
    if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "image/webp";
    if (b.toString("latin1", 0, 5) === "%PDF-") return "application/pdf";
    return null;
}

export function POST(request: Request) {
    return asOwner(request, async () => {
        if (Number(request.headers.get("content-length") ?? 0) > MAX) return fail("This file is larger than 4 MB.", 413);
        const bytes = Buffer.from(await request.arrayBuffer());
        if (!bytes.length || bytes.length > MAX) return fail("This file is empty or larger than 4 MB.", 413);
        const type = realType(bytes);
        if (!type) return fail("Use a JPG, PNG, WebP or PDF file.", 415);
        const id = randomUUID();
        const name = decodeURIComponent(request.headers.get("x-file-name") ?? "").slice(0, 80);
        await getDb().insert(media).values({ id, type, name, bytes });
        return NextResponse.json({ url: `/api/media/${id}` });
    });
}
