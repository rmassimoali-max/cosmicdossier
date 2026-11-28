#!/usr/bin/env bash
set -euo pipefail
[[ "${TEST_DATABASE_URL:-}" == "postgresql://postgres:postgres@127.0.0.1:5432/postgres" && "${GITHUB_ACTIONS:-}" == "true" ]] || { echo "Disposable GitHub CI database required"; exit 1; }
tmp=$(mktemp -d)
sql() { psql "$TEST_DATABASE_URL" -X -v ON_ERROR_STOP=1 -Atq -c "$1"; }
cleanup() {
  sql "drop function if exists private.cleanup_deletion_fresh_auth_attempts(); drop function if exists private.reserve_deletion_fresh_auth_attempt(uuid); drop table if exists private.deletion_fresh_auth_attempts; drop owned by deletion_fresh_auth_rate_backend; drop role if exists deletion_fresh_auth_rate_worker; drop role if exists deletion_fresh_auth_rate_backend;" >/dev/null
  rm -rf "$tmp"
}
python3 - <<'PY' | psql "$TEST_DATABASE_URL" -X -v ON_ERROR_STOP=1
from pathlib import Path
draft = Path("docs/sql/deletion-fresh-auth-rate-review.sql").read_text()
print(draft.split("-- Owner-only synthetic tests.", 1)[0])
print("""
create role deletion_fresh_auth_rate_backend nologin noinherit;
create role deletion_fresh_auth_rate_worker login noinherit;
grant deletion_fresh_auth_rate_backend to deletion_fresh_auth_rate_worker;
grant usage on schema private to deletion_fresh_auth_rate_backend;
grant select, insert on private.deletion_fresh_auth_attempts to deletion_fresh_auth_rate_backend;
grant usage on sequence private.deletion_fresh_auth_attempts_attempt_id_seq to deletion_fresh_auth_rate_backend;
create policy rate_access on private.deletion_fresh_auth_attempts to deletion_fresh_auth_rate_backend using (true) with check (true);
grant execute on function private.reserve_deletion_fresh_auth_attempt(uuid) to deletion_fresh_auth_rate_backend;
commit;
""")
PY
trap cleanup EXIT
identity_sql=$(python3 - <<'PY'
from pathlib import Path
import re
source = Path("src/lib/deletion-fresh-auth-rate-connection.server.ts").read_text()
print(re.search(r'export const RATE_IDENTITY_SQL =\s*"([^"]+)";', source).group(1))
PY
)
check_identity() {
  sql "begin isolation level read committed; set session authorization deletion_fresh_auth_rate_worker; set local role deletion_fresh_auth_rate_backend; $identity_sql; rollback;"
}
[[ $(check_identity) == t ]]
sql "grant select on auth.users to deletion_fresh_auth_rate_backend;"
[[ $(check_identity) == f ]]
sql "revoke select on auth.users from deletion_fresh_auth_rate_backend;"
sql "grant delete on private.deletion_fresh_auth_attempts to deletion_fresh_auth_rate_backend;"
[[ $(check_identity) == f ]]
sql "revoke delete on private.deletion_fresh_auth_attempts from deletion_fresh_auth_rate_backend;"
sql "grant execute on function private.cleanup_deletion_fresh_auth_attempts() to deletion_fresh_auth_rate_backend;"
[[ $(check_identity) == f ]]
sql "revoke execute on function private.cleanup_deletion_fresh_auth_attempts() from deletion_fresh_auth_rate_backend;"
[[ $(check_identity) == t ]]
echo "PASS: rate connection identity rejects excessive privileges"
# Reservation role must not erase history, invoke cleanup or access auth data.
for statement in   "delete from private.deletion_fresh_auth_attempts"   "update private.deletion_fresh_auth_attempts set attempted_at = now()"   "truncate private.deletion_fresh_auth_attempts"   "select private.cleanup_deletion_fresh_auth_attempts()"   "select * from auth.users"; do
  if sql "set role deletion_fresh_auth_rate_backend; $statement;" > "$tmp/denied" 2>&1; then
    echo "Unexpected reservation role permission"
    exit 1
  fi
  grep -qi 'permission denied' "$tmp/denied"
done
rm -f "$tmp/denied"
# Snapshot isolation cannot safely observe the previous lock holder's reservation.
for isolation in "repeatable read" "serializable"; do
  result=$(sql "begin isolation level $isolation; set local role deletion_fresh_auth_rate_backend; select private.reserve_deletion_fresh_auth_attempt('33333333-3333-4333-8333-333333333333'); commit;")
  [[ "$result" == "f" ]]
done
[[ $(sql "select count(*) from private.deletion_fresh_auth_attempts;") == 0 ]]
for i in 1 2 3 4; do
  sql "begin isolation level read committed; set local role deletion_fresh_auth_rate_backend; select private.reserve_deletion_fresh_auth_attempt('33333333-3333-4333-8333-333333333333'); select pg_sleep(1); commit;" > "$tmp/$i" &
  pids[$i]=$!
done
for i in 1 2 3 4; do wait "${pids[$i]}"; done
[[ $(grep -hxc 't' "$tmp/"* | awk '{s+=$1} END {print s}') == 1 ]]
[[ $(grep -hxc 'f' "$tmp/"* | awk '{s+=$1} END {print s}') == 3 ]]
[[ $(sql "select count(*) from private.deletion_fresh_auth_attempts;") == 1 ]]
echo "PASS: four concurrent reservations yield exactly one success"
