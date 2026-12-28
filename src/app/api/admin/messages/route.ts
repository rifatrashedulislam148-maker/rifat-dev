import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { asOwner } from "@/lib/http";

export function GET(request: Request) {
    return asOwner(request, async () => NextResponse.json(await getDb().select().from(messages).orderBy(desc(messages.id)).limit(300)));
}
