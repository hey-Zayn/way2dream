import { defineConfig } from "prisma/config";
import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL ?? "postgresql://user:pass@localhost:5432/generate";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // `prisma generate` only reads the schema; it does not connect to PostgreSQL.
    // Keep generation available during dependency installation, while runtime
    // database access remains strictly validated in `lib/env.ts`.
    url: databaseUrl,
  },
});
