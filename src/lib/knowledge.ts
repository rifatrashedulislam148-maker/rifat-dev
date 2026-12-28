import "server-only";
import type { Content } from "@/lib/content";

/** What Rossa may read: short notes made from the public content only */
type Note = { section: string; text: string; always?: boolean };

const line = (...parts: unknown[]) => parts.filter((p) => typeof p === "string" && p.trim()).join(". ");

export function notes(content: Content): Note[] {
    const { c } = content;
    const link = content.link as Record<string, string>;
    const prof = content.prof as Record<string, string>;
    const fnd = content.fnd as Record<string, string>;
    const now = content.now as Record<string, string | number | boolean>;
    const list = (key: string, section: string, label: string, fields: string[]): Note[] =>
        c[key].map((o) => ({ section, text: `${label}: ${line(...fields.map((f) => o[f]))}` }));
    return [
        { section: "about", always: true, text: `Rifat wrote about himself: ${line(prof.name, prof.say, prof.open)}` },
        { section: "contact", always: true, text: `Contact: ${line(link.email, "or the contact form on this page")}` },
        ...(now.on ? [{ section: "", always: true, text: `Right now: ${line(now.doing, `mood ${now.mood}`, now.free, now.more)}` }] : []),
        { section: "founder", text: `Startup: ${line(fnd.n1 + " " + fnd.n2, fnd.text.replace(/\*/g, ""), fnd.facts.replace(/\n/g, ", "))}` },
        ...list("qa", "", "Answer from Rifat", ["title", "about"]),
        ...list("fut", "founder", "Startup plan", ["title", "state", "items"]),
        ...list("project", "projects", "Project", ["title", "about", "badge", "tech"]),
        ...list("area", "research", "Research area", ["title", "about"]),
        ...list("int", "research", "Research question", ["title", "about"]),
        ...list("paper", "papers", "Paper", ["title", "authors", "status", "venue", "about", "role"]),
        ...list("doc", "docs", "Document", ["type", "title", "about"]),
        ...list("stu", "studies", "Small study", ["title", "method", "limit"]),
        ...list("education", "path", "Education", ["title", "at", "year", "res", "about"]),
        ...list("experience", "path", "Experience", ["title", "at", "year", "about"]),
        ...list("about", "about", "About", ["title", "about"]),
        ...list("hob", "moments", "Hobby", ["title", "about"]),
        ...list("course", "base", "Course", ["title", "mark", "about"]),
        ...list("lcp", "dsa", "Solved problem", ["title", "level", "topic", "about"]),
        ...list("vid", "teach", "Teaching video", ["title", "topic"]),
        ...c.ach.filter((o) => o.v).map((o) => ({ section: "scores", text: `Result: ${line(o.title, o.v, o.d)}` })),
        { section: "skills", text: `Tools and skills: ${c.skill.map((o) => o.title).join(", ")}` },
        ...c.skill.filter((o) => o.where || o.note).map((o) => ({ section: "skills", text: `Skill: ${line(o.title, o.note, o.where ? `used in ${o.where}` : "")}` })),
        ...c.own.map((o) => ({ section: "", text: line(o.title, o.about, o.items) })),
    ];
}

// Common Bangla and Banglish words, so the right notes are found
const WORDS: [RegExp, string][] = [
    [/গবেষণা|gobeshona/, "research paper"], [/প্রজেক্ট|kaj|কাজ/, "project"], [/পড়া|পড়|porashona|pore/, "education course"],
    [/শখ|shokh/, "hobby"], [/যোগাযোগ|jogajog/, "contact"], [/স্কিল|পারে|pare/, "skill tools"], [/চাকরি|chakri|অভিজ্ঞতা/, "experience"],
    [/ভবিষ্যৎ|vobisshot/, "startup plan"], [/কোম্পানি|স্টার্টআপ|বেলা/, "startup bellarossa"], [/পেপার/, "paper"], [/recruit|hire|নিয়োগ/, "experience project skill education"],
];

/** The notes that share the most words with the question, inside a small budget */
export function findNotes(content: Content, question: string, budget = 5200): string {
    let q = question.toLowerCase();
    for (const [pattern, words] of WORDS) if (pattern.test(q)) q += " " + words;
    const words = [...new Set(q.split(/[^\p{L}\p{M}\p{N}+#]+/u).filter((w) => w.length > 2))].map((w) => w.replace(/s$/, ""));
    const scored = notes(content).map((note, i) => {
        const text = note.text.toLowerCase();
        return { note, i, score: (note.always ? 100 : 0) + words.reduce((n, w) => n + (text.includes(w) ? 1 : 0), 0) };
    });
    let used = 0;
    return scored
        .sort((a, b) => b.score - a.score || a.i - b.i)
        .filter(({ note }) => (used += note.text.length + 14) <= budget)
        .map(({ note }) => `[${note.section || "none"}] ${note.text}`)
        .join("\n");
}
