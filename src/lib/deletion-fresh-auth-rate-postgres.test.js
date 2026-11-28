import { expect, test } from "bun:test";
import {
  openFreshAuthRatePostgres,
  readRateConnectionConfig,
} from "./deletion-fresh-auth-rate-postgres.server";

const env = {
  ACCOUNT_DELETION_FRESH_AUTH_ENABLED: "true",
  VERCEL_ENV: "preview",
  DELETION_FRESH_AUTH_RATE_DATABASE_URL:
    "postgresql://deletion_fresh_auth_rate_worker.umcpchdifhxhxvhnatxo:synthetic@aws-1-us-east-2.pooler.supabase.com:5432/postgres?sslmode=verify-full",
  DELETION_FRESH_AUTH_DATABASE_CA:
    "-----BEGIN CERTIFICATE-----\nfixture\n-----END CERTIFICATE-----",
};

test("disabled gate never opens a database connection", async () => {
  expect(await openFreshAuthRatePostgres({})).toBeNull();
});

test("only dedicated development preview configuration is accepted", () => {
  expect(readRateConnectionConfig(env)?.url).not.toContain("sslmode");
  for (const overrides of [
    { VERCEL_ENV: "production" },
    { DELETION_FRESH_AUTH_DATABASE_CA: "" },
    {
      DELETION_FRESH_AUTH_RATE_DATABASE_URL: env.DELETION_FRESH_AUTH_RATE_DATABASE_URL.replace(
        "verify-full",
        "disable",
      ),
    },
    {
      DELETION_FRESH_AUTH_RATE_DATABASE_URL: env.DELETION_FRESH_AUTH_RATE_DATABASE_URL.replace(
        "rate_worker",
        "worker",
      ),
    },
  ]) {
    expect(() => readRateConnectionConfig({ ...env, ...overrides })).toThrow();
  }
});
