import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { contentHistory } from "@/db/schema";
import { checkContent, listVersions, saveContent } from "@/lib/content";
import { asOwner, fail, readJson } from "@/lib/http";

export function GET(request: Request) {
    return asOwner(request, async () => NextResponse.json(await listVersions()));
}

export function POST(request: Request) {
    return asOwner(request, async () => {
        const id = Number((await readJson(request, 200))?.id);
        if (!Number.isInteger(id)) return fail("Choose a version.");
        const [old] = await getDb().select().from(contentHistory).where(eq(contentHistory.id, id));
        const data = checkContent(old?.data);
        if (!data) return fail("This version is not there any more.", 404);
        await saveContent(data, 0, true);
        revalidatePath("/");
        return NextResponse.json({ success: true });
    });
}
