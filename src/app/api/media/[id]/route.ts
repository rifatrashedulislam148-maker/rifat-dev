import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { media } from "@/db/schema";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (!/^[\w-]{10,60}$/.test(id)) return new Response("Not found", { status: 404 });
    const [file] = await getDb().select().from(media).where(eq(media.id, id));
    if (!file) return new Response("Not found", { status: 404 });
    const name = file.name.replace(/[^\w. -]/g, "_") || "file";
    return new Response(new Uint8Array(file.bytes), {
        headers: {
            "Content-Type": file.type,
            "Content-Length": String(file.bytes.length),
            "Content-Disposition": `inline; filename="${name}"`,
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'self'",
        },
    });
}
