import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { asOwner, readJson } from "@/lib/http";

type Context = { params: Promise<{ id: string }> };

export function PATCH(request: Request, { params }: Context) {
    return asOwner(request, async () => {
        const read = (await readJson(request, 200))?.read === true;
        await getDb().update(messages).set({ read }).where(eq(messages.id, Number((await params).id) || 0));
        return NextResponse.json({ success: true });
    });
}

export function DELETE(request: Request, { params }: Context) {
    return asOwner(request, async () => {
        await getDb().delete(messages).where(eq(messages.id, Number((await params).id) || 0));
        return NextResponse.json({ success: true });
    });
}
