import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

/** Where the auth setup project saves the logged-in browser state. Gitignored. */
export const AUTH_FILE = path.resolve(__dirname, '..', 'playwright', '.auth', 'user.json');

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback;
  return ['1', 'true', 'yes'].includes(value.toLowerCase());
}

/** Typed, defaulted access to environment variables. See .env.example. */
export const env = {
  baseURL: process.env.BASE_URL ?? 'https://parabank.parasoft.com/',
  headless: bool(process.env.HEADLESS, true),
  /** Password used for the user that the setup project registers. */
  userPassword: process.env.PARABANK_PASSWORD ?? 'Test@1234',
  logLevel: (process.env.LOG_LEVEL ?? 'info').toLowerCase(),
} as const;
