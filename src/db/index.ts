import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type Database = PostgresJsDatabase<typeof schema>;

// One connection for the whole server, also while `next dev` reloads files
const store = globalThis as unknown as { rifatDb?: Database };

export function getDb(): Database {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    store.rifatDb ??= drizzle(postgres(process.env.DATABASE_URL, { prepare: false, max: 5 }), { schema });
    return store.rifatDb;
}

/** Postgres says 42P01 for a missing table and 42703 for a missing column. */
export function isMissingTable(error: unknown): boolean {
    for (let e = error as { code?: string; cause?: unknown } | undefined, i = 0; e && i < 4; i++) {
        if (e.code === "42P01" || e.code === "42703") return true;
        e = e.cause as typeof e;
    }
    return false;
}
