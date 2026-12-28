import "server-only";
import { asc, desc, eq, sql } from "drizzle-orm";
import { getDb, isMissingTable } from "@/db";
import { contentHistory, siteContent } from "@/db/schema";
import defaults from "@/portfolio/content/defaults.json";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type Item = { [key: string]: Json | undefined };
export type Content = { c: Record<string, Item[]>; sec: Record<string, Item> } & Record<string, Json>;

const DEFAULTS = defaults as unknown as Content;
const isObject = (v: unknown): v is Record<string, Json> => !!v && typeof v === "object" && !Array.isArray(v);

/** Adds anything a newer version of the code expects and the saved content does not have yet */
export function withDefaults(saved: unknown): Content {
    const out: Record<string, Json> = structuredClone(DEFAULTS);
    if (!isObject(saved)) return out as Content;
    for (const key of Object.keys(out)) {
        const value = saved[key];
        if (value === undefined) continue;
        out[key] = isObject(out[key]) && isObject(value) ? { ...(out[key] as object), ...value } : value;
    }
    return out as Content;
}

export async function loadContent(): Promise<{ data: Content; version: number }> {
    if (!process.env.DATABASE_URL) return { data: withDefaults(null), version: 0 };
    try {
        const [row] = await getDb().select().from(siteContent).where(eq(siteContent.id, "main"));
        return row ? { data: withDefaults(row.data), version: row.version } : { data: withDefaults(null), version: 0 };
    } catch (error) {
        // Before `pnpm db:push`, or while Vercel is building, show the starting content.
        // Later errors are thrown, so Next.js keeps serving the last good page.
        if (isMissingTable(error) || process.env.NEXT_PHASE === "phase-production-build") {
            console.warn("Content table not ready, using src/portfolio/content/defaults.json");
            return { data: withDefaults(null), version: 0 };
        }
        throw error;
    }
}

// ---------- Saving

const IMAGE_KEYS = new Set(["img", "img2", "img3", "logo", "cv"]);
const IMAGE = /^(\/api\/media\/[\w-]{10,60}|\/portfolio\/[\w.-]+|[A-Z][A-Z0-9]{1,3})$/;

function clean(value: unknown, key: string, depth: number): Json | undefined {
    if (depth > 6) return undefined;
    if (typeof value === "string") {
        // "logo" is a picture on the startup page, and a short icon name on a skill
        const iconName = key === "logo" && /^[a-z0-9]{1,30}$/.test(value);
        return IMAGE_KEYS.has(key) && !IMAGE.test(value) && !iconName ? "" : value.slice(0, 5000);
    }
    if (typeof value === "number") return Number.isFinite(value) ? value : 0;
    if (typeof value === "boolean" || value === null) return value;
    if (Array.isArray(value)) return value.slice(0, 500).flatMap((v) => clean(v, "", depth + 1) ?? []);
    if (!isObject(value)) return undefined;
    const out: Record<string, Json> = {};
    for (const [k, v] of Object.entries(value).slice(0, 400)) {
        if (k === "__proto__" || k === "constructor" || k.length > 200) continue;
        const next = clean(v, key === "big" ? "img" : k, depth + 1);
        if (next !== undefined) out[k] = next;
    }
    return out;
}

/** Keeps only the parts the site knows. Returns null when the shape is wrong. */
export function checkContent(input: unknown): Content | null {
    if (!isObject(input) || !isObject(input.c)) return null;
    const out: Record<string, Json> = {};
    for (const key of Object.keys(DEFAULTS)) {
        const value = clean(input[key], key, 1);
        const wanted = DEFAULTS[key];
        if (value === undefined || Array.isArray(value) !== Array.isArray(wanted) || typeof value !== typeof wanted) return null;
        out[key] = value;
    }
    const lists = out.c as Record<string, Json>;
    for (const key of Object.keys(lists)) if (!(key in DEFAULTS.c) || !Array.isArray(lists[key])) delete lists[key];
    return withDefaults(out);
}

/** Returns the new version, or null when somebody saved a newer one in between */
export async function saveContent(data: Content, version: number, force = false): Promise<number | null> {
    return getDb().transaction(async (tx) => {
        const [now] = await tx.select().from(siteContent).where(eq(siteContent.id, "main")).for("update");
        if (now && now.version !== version && !force) return null;
        if (now) {
            const [last] = await tx.select({ at: contentHistory.createdAt }).from(contentHistory).orderBy(desc(contentHistory.id)).limit(1);
            // One copy for each ten minutes of work is enough
            if (force || !last || Date.now() - last.at.getTime() > 10 * 60 * 1000) {
                await tx.insert(contentHistory).values({ data: now.data });
                await tx.execute(sql`delete from ${contentHistory} where ${contentHistory.id} not in (select id from content_history order by id desc limit 20)`);
            }
        }
        const next = (now?.version ?? 0) + 1;
        await tx
            .insert(siteContent)
            .values({ id: "main", data, version: next })
            .onConflictDoUpdate({ target: siteContent.id, set: { data, version: next, updatedAt: new Date() } });
        return next;
    });
}

export const listVersions = () =>
    getDb().select({ id: contentHistory.id, at: contentHistory.createdAt }).from(contentHistory).orderBy(desc(contentHistory.id), asc(contentHistory.createdAt));

// ---------- What visitors may see

const PARTS: Record<string, string[]> = {
    research: ["area", "int"], work: ["cyc", "fl"], papers: ["paper"], docs: ["doc"], founder: ["fut"],
    studies: ["stu", "jr", "dest"], base: ["course"], dsa: ["pat", "lcp"], projects: ["project"], teach: ["vid"],
    moments: ["hob", "pics", "gal"], about: ["about", "pho"], path: ["yr", "education", "experience", "notes"], scores: ["ach"],
};

const withoutPrivateLinks = (item: Item): Item => {
    const { loff, ...rest } = item;
    if (Array.isArray(loff)) for (const key of loff) if (typeof key === "string") rest[key] = "";
    return rest;
};

/** Hidden cards, switched-off links and unconfirmed results never leave the server */
export function publicContent(all: Content): Content {
    const out = structuredClone(all);
    for (const [key, list] of Object.entries(out.c))
        out.c[key] = list.filter((item) => !item.off).map((item) => {
            const shown = withoutPrivateLinks(item);
            if (key === "paper" && shown.hv && shown.status === "Under review") shown.venue = "";
            if (shown.tmp) Object.assign(shown, { tmp: false, v: "", d: "", res: "" });
            return shown;
        });
    for (const [section, lists] of Object.entries(PARTS))
        if (out.sec[section]?.off) for (const key of lists) out.c[key] = [];
    out.link = withoutPrivateLinks(out.link as Item) as Json;
    out.fnd = (out.sec.founder?.off ? DEFAULTS.fnd : withoutPrivateLinks(out.fnd as Item)) as Json;
    const now = out.now as { on?: boolean };
    if (!now.on) out.now = { ...(DEFAULTS.now as object), on: false, doing: "", more: "" };
    return out;
}
