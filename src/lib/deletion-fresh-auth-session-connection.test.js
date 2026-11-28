import { expect, test } from "bun:test";
import { createRestrictedSessionExecutor } from "./deletion-fresh-auth-session-connection.server";
import { SESSION_STATE_SQL } from "./deletion-fresh-auth-session-state.server";

test("session executor permits only the exact two-identity lookup", async () => {
  const ids = ["22222222-2222-4222-8222-222222222222", "11111111-1111-4111-8111-111111111111"];
  let calls = 0;
  const db = createRestrictedSessionExecutor({
    async query(statement, params) {
      calls++;
      expect(statement).toBe(SESSION_STATE_SQL);
      expect(params).toEqual(ids);
      return { rows: [] };
    },
  });
  for (const [statement, params] of [
    ["select * from auth.sessions", ids],
    [SESSION_STATE_SQL + ";", ids],
    [SESSION_STATE_SQL, [ids[0]]],
    [SESSION_STATE_SQL, [ids[0], null]],
    [SESSION_STATE_SQL, [ids[0], "invalid"]],
  ]) {
    await expect(db.query(statement, params)).rejects.toThrow();
  }
  expect(calls).toBe(0);
  await expect(db.query(SESSION_STATE_SQL, ids)).resolves.toEqual({ rows: [] });
  expect(calls).toBe(1);
});
