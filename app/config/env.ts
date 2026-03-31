// Next.js automatically loads .env.local — no dotenv import needed.
// This file centralises env-var access for type safety.

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not defined in environment variables");
}

export const env = {
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? "",
  DATABASE_URL: process.env.DATABASE_URL ?? "",
  PORT: process.env.PORT ?? "3000",
  NODE_ENV: process.env.NODE_ENV ?? "development",
  GEMINI_MODEL: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
  SUPER_USER_SECRET: process.env.SUPER_USER_SECRET ?? "",
} as const;