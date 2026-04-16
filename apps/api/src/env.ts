import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  GITHUB_CLIENT_ID: z.string().min(1),
  GITHUB_CLIENT_SECRET: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  API_PORT: z.coerce.number().default(3001),
  WEB_URL: z.string().url().default('http://localhost:5173'),
  API_URL: z.string().url().default('http://localhost:3001'),
  DEV_AUTH_BYPASS: z.coerce.boolean().default(false),
});

export const env = envSchema.parse(process.env);
