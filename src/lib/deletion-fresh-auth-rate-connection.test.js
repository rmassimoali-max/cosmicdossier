import { expect, test } from "bun:test";
import { createRestrictedRateExecutor } from "./deletion-fresh-auth-rate-connection.server";
import { FRESH_AUTH_RESERVE_SQL } from "./deletion-fresh-auth-rate.server";

test("restricted rate executor only forwards the exact reservation statement", async () => {
  const calls = [];
  const db = createRestrictedRateExecutor({
    async query(statement, params) {
      calls.push([statement, params]);
      return { rows: [{ reserved: true }] };
    },
  });
  const id = "11111111-1111-4111-8111-111111111111";
  for (const [statement, params] of [
    ["select 1", []],
    [FRESH_AUTH_RESERVE_SQL + ";", [id]],
    [FRESH_AUTH_RESERVE_SQL, []],
    [FRESH_AUTH_RESERVE_SQL, [id, id]],
    [FRESH_AUTH_RESERVE_SQL, ["invalid"]],
    [FRESH_AUTH_RESERVE_SQL, [null]],
  ]) {
    await expect(db.query(statement, params)).rejects.toThrow();
  }
  expect(calls).toEqual([]);
  expect(await db.query(FRESH_AUTH_RESERVE_SQL, [id])).toEqual({ rows: [{ reserved: true }] });
  expect(calls).toEqual([[FRESH_AUTH_RESERVE_SQL, [id]]]);
});
