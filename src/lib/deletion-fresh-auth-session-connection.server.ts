import { SESSION_STATE_SQL } from "./deletion-fresh-auth-session-state.server";
import type { DeletionSqlExecutor } from "./deletion-store.server";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// The driver must establish the dedicated reader role and a read-only
// transaction before checking identity and executing the exact lookup.
export const SESSION_READER_IDENTITY_SQL =
  "select current_user = 'deletion_session_presence_reader' and session_user = 'deletion_session_presence_worker' and current_setting('transaction_read_only') = 'on' and not exists (select 1 from pg_catalog.pg_roles r where r.rolname not in (current_user, session_user) and (pg_has_role(current_user,r.oid,'MEMBER') or pg_has_role(session_user,r.oid,'MEMBER'))) and not exists (select 1 from pg_catalog.pg_roles where rolname in (current_user,session_user) and (rolsuper or rolcreaterole or rolcreatedb or rolbypassrls or rolreplication)) and not exists (select 1 from pg_catalog.pg_class c join pg_catalog.pg_namespace n on n.oid=c.relnamespace where n.nspname in ('auth','public','private') and c.relkind in ('r','p','v','m','f') and (has_table_privilege(current_user,c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') or has_table_privilege(session_user,c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') or has_any_column_privilege(session_user,c.oid,'SELECT,INSERT,UPDATE,REFERENCES') or has_any_column_privilege(current_user,c.oid,'INSERT,UPDATE,REFERENCES') or (c.oid <> 'auth.sessions'::regclass and has_any_column_privilege(current_user,c.oid,'SELECT')))) and not exists (select 1 from pg_catalog.pg_attribute a where a.attrelid='auth.sessions'::regclass and a.attnum>0 and not a.attisdropped and has_column_privilege(current_user,a.attrelid,a.attnum,'SELECT') <> (a.attname in ('id','user_id','created_at','refreshed_at','not_after'))) and not exists (select 1 from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid=p.pronamespace where n.nspname='private' and (has_function_privilege(current_user,p.oid,'EXECUTE') or has_function_privilege(session_user,p.oid,'EXECUTE'))) as allowed";

export function createRestrictedSessionExecutor(db: DeletionSqlExecutor): DeletionSqlExecutor {
  return {
    async query<T extends Record<string, unknown>>(statement: string, params: readonly unknown[]) {
      if (
        statement !== SESSION_STATE_SQL ||
        params.length !== 2 ||
        !params.every((param) => typeof param === "string" && uuid.test(param))
      ) {
        throw new Error("Unsupported session reader operation.");
      }
      return db.query<T>(statement, params);
    },
  };
}
