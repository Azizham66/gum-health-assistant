import "dotenv/config";

export const env = {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    DATABASE_URL: process.env.DATABASE_URL,
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV || "development",
    GEMINI_MODEL: process.env.GEMINI_MODEL || "gemini-2.5-flash",
}