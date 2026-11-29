import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().url(),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  EMAIL_USER: z.string().min(1),
  EMAIL_PASS: z.string().min(1),
  ADMIN_EMAIL: z.string().email(),
  DATA_ENCRYPTION_KEY: z.string().transform((value, ctx) => {
    const decoded = Buffer.from(value, "base64");
    if (decoded.length !== 32) {
      ctx.addIssue({ code: "custom", message: "DATA_ENCRYPTION_KEY must decode to 32 bytes." });
      return z.NEVER;
    }
    return decoded;
  }),
  UPSTASH_REDIS_REST_URL: z.string().url(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
});

export const env = schema.parse({
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASS: process.env.EMAIL_PASS,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL,
  DATA_ENCRYPTION_KEY: process.env.DATA_ENCRYPTION_KEY,
  UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
  UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
});
