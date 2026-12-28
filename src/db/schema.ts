import { boolean, customType, index, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

/** Everything the site shows, as one JSON document. Its shape is in src/portfolio/content/defaults.json */
export const siteContent = pgTable("site_content", {
    id: text("id").primaryKey(),
    data: jsonb("data").notNull(),
    version: integer("version").notNull().default(1),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

/** The last 20 versions, for "Bring back" in the admin */
export const contentHistory = pgTable("content_history", {
    id: serial("id").primaryKey(),
    data: jsonb("data").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/** Uploaded pictures and the CV */
export const media = pgTable("media", {
    id: text("id").primaryKey(),
    type: text("type").notNull(),
    name: text("name").notNull().default(""),
    bytes: bytea("bytes").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/** Counts requests, so nobody can flood the forms or the chat */
export const rateLimits = pgTable(
    "rate_limits",
    {
        key: text("key").primaryKey(),
        count: integer("count").notNull().default(1),
        resetAt: timestamp("reset_at", { withTimezone: true }).notNull(),
    },
    (table) => [index("rate_limits_reset_idx").on(table.resetAt)]
);

export const messages = pgTable("messages", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    purpose: text("purpose").notNull(),
    message: text("message").notNull(),
    read: boolean("read").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const passwordResetOtps = pgTable("password_reset_otps", {
    id: serial("id").primaryKey(),
    email: text("email").notNull(),
    /** A keyed hash of the code, never the code itself */
    otp: text("otp").notNull(),
    attempts: integer("attempts").default(0).notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    used: boolean("used").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * The table of the first site. The new site does not read it, but it stays here
 * so that `pnpm db:push` does not offer to delete it.
 */
export const projects = pgTable("projects", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    tech: text("tech").notNull(),
    status: text("status"),
    image: text("image"),
    demoUrl: text("demo_url"),
    githubUrl: text("github_url"),
    youtubeUrl: text("youtube_url"),
    featured: boolean("featured").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
