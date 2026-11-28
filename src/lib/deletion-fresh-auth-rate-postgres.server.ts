import postgres from "postgres";
import {
  createRestrictedRateExecutor,
  RATE_IDENTITY_SQL,
} from "./deletion-fresh-auth-rate-connection.server";

export function readRateConnectionConfig(env: Record<string, string | undefined>) {
  if (env["ACCOUNT_DELETION_FRESH_AUTH_ENABLED"] !== "true") return null;
  const url = new URL(env["DELETION_FRESH_AUTH_RATE_DATABASE_URL"] ?? "");
  const ca = env["DELETION_FRESH_AUTH_DATABASE_CA"];
  if (
    env["VERCEL_ENV"] !== "preview" ||
    url.protocol !== "postgresql:" ||
    url.hostname !== "aws-1-us-east-2.pooler.supabase.com" ||
    url.username !== "deletion_fresh_auth_rate_worker.umcpchdifhxhxvhnatxo" ||
    !url.password ||
    url.pathname !== "/postgres" ||
    (url.port !== "" && url.port !== "5432") ||
    url.hash ||
    url.search !== "?sslmode=verify-full" ||
    !ca?.startsWith("-----BEGIN CERTIFICATE-----") ||
    !ca.trimEnd().endsWith("-----END CERTIFICATE-----")
  ) {
    throw new Error("Invalid rate reservation database configuration.");
  }
  url.search = "";
  return { url: url.toString(), ca };
}

/** Preview-only, dedicated rate reservation connection. */
export async function openFreshAuthRatePostgres(env: Record<string, string | undefined>) {
  let config: ReturnType<typeof readRateConnectionConfig>;
  try {
    config = readRateConnectionConfig(env);
  } catch {
    throw new Error("Rate reservation database unavailable.");
  }
  if (!config) return null;
  const sql = postgres(config.url, {
    ssl: { rejectUnauthorized: true, ca: config.ca },
    max: 1,
    connect_timeout: 5,
    idle_timeout: 10,
    prepare: false,
    connection: { statement_timeout: 5000 },
  });
  try {
    const executor = createRestrictedRateExecutor({
      async query<T extends Record<string, unknown>>(
        statement: string,
        params: readonly unknown[],
      ) {
        try {
          const rows = await sql.begin("isolation level read committed", async (tx) => {
            await tx`set local role deletion_fresh_auth_rate_backend`;
            const identity = await tx.unsafe<{ allowed: boolean }[]>(RATE_IDENTITY_SQL);
            if (identity.length !== 1 || identity[0]?.allowed !== true) {
              throw new Error("Unexpected rate reservation identity.");
            }
            return await tx.unsafe<T[]>(statement, [String(params[0])]);
          });
          return { rows: Array.from(rows) };
        } catch {
          throw new Error("Rate reservation database operation unavailable.");
        }
      },
    });
    await sql.begin("isolation level read committed", async (tx) => {
      await tx`set local role deletion_fresh_auth_rate_backend`;
      const identity = await tx.unsafe<{ allowed: boolean }[]>(RATE_IDENTITY_SQL);
      if (identity.length !== 1 || identity[0]?.allowed !== true) {
        throw new Error("Unexpected rate reservation identity.");
      }
    });
    return {
      ...executor,
      async close() {
        await sql.end({ timeout: 1 });
      },
    };
  } catch {
    await sql.end({ timeout: 1 }).catch(() => undefined);
    throw new Error("Rate reservation database unavailable.");
  }
}
