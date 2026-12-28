import { defineConfig } from "drizzle-kit";

// drizzle-kit reads .env by itself. Next.js projects often keep the values in .env.local, so read that too.
try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local here, which is fine
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
