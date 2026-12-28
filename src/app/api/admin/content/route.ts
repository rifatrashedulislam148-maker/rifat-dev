import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { checkContent, saveContent } from "@/lib/content";
import { asOwner, fail, readJson } from "@/lib/http";

export function PUT(request: Request) {
    return asOwner(request, async () => {
        const body = await readJson(request, 2_000_000);
        const data = checkContent(body?.data);
        if (!data) return fail("This content could not be read, so nothing was saved.");
        const version = await saveContent(data, Number(body?.version) || 0);
        if (version === null) return fail("The site was changed in another tab. Reload this page first.", 409);
        revalidatePath("/");
        return NextResponse.json({ version });
    });
}
