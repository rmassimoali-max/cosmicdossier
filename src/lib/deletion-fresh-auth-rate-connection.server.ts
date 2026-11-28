import { FRESH_AUTH_RESERVE_SQL } from "./deletion-fresh-auth-rate.server";
import type { DeletionSqlExecutor } from "./deletion-store.server";

export const RATE_IDENTITY_SQL =
  "select current_user = 'deletion_fresh_auth_rate_backend' and session_user = 'deletion_fresh_auth_rate_worker' and current_setting('transaction_isolation') = 'read committed' and not exists (select 1 from pg_catalog.pg_roles r where r.rolname not in (current_user, session_user) and (pg_has_role(current_user,r.oid,'MEMBER') or pg_has_role(session_user,r.oid,'MEMBER'))) and not exists (select 1 from pg_catalog.pg_roles where rolname in (current_user,session_user) and (rolsuper or rolcreaterole or rolcreatedb or rolbypassrls or rolreplication)) and has_function_privilege(current_user,'private.reserve_deletion_fresh_auth_attempt(uuid)','EXECUTE') and not has_function_privilege(current_user,'private.cleanup_deletion_fresh_auth_attempts()','EXECUTE') and not has_table_privilege(current_user,'private.deletion_fresh_auth_attempts','UPDATE,DELETE,TRUNCATE') and not has_any_column_privilege(current_user,'private.deletion_fresh_auth_attempts','UPDATE') as allowed";

// Staged executor boundary. A dedicated driver must establish the restricted
// role and Read Committed transaction for every operation.
export function createRestrictedRateExecutor(db: DeletionSqlExecutor): DeletionSqlExecutor {
  return {
    async query<T extends Record<string, unknown>>(statement: string, params: readonly unknown[]) {
      if (
        statement !== FRESH_AUTH_RESERVE_SQL ||
        params.length !== 1 ||
        typeof params[0] !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(params[0])
      ) {
        throw new Error("Unsupported rate reservation operation.");
      }
      return db.query<T>(statement, params);
    },
  };
}
