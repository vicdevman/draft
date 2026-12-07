import assert from "node:assert/strict";
import { test } from "node:test";
import { nextRunAt } from "../shared/schedule";

const at = (iso: string) => new Date(iso);

test("daily: later today, otherwise tomorrow", () => {
  const schedule = { cadence: "daily" as const, time: "07:00", timezone: "Africa/Lagos" };
  assert.equal(nextRunAt(schedule, at("2026-12-07T05:00:00Z")), "2026-12-07T06:00:00.000Z");
  assert.equal(nextRunAt(schedule, at("2026-12-07T06:00:00Z")), "2026-12-08T06:00:00.000Z");
});

test("weekdays skips the weekend", () => {
  const schedule = { cadence: "weekdays" as const, time: "09:00", timezone: "UTC" };
  assert.equal(nextRunAt(schedule, at("2026-12-04T10:00:00Z")), "2026-12-07T09:00:00.000Z");
});

test("weekly runs on Mondays", () => {
  const schedule = { cadence: "weekly" as const, time: "09:00", timezone: "UTC" };
  assert.equal(nextRunAt(schedule, at("2026-12-07T10:00:00Z")), "2026-12-14T09:00:00.000Z");
});

test("keeps local time across a daylight-saving change", () => {
  const schedule = { cadence: "daily" as const, time: "07:00", timezone: "Europe/London" };
  assert.equal(nextRunAt(schedule, at("2026-03-28T12:00:00Z")), "2026-03-29T06:00:00.000Z");
  assert.equal(nextRunAt(schedule, at("2026-10-24T12:00:00Z")), "2026-10-25T07:00:00.000Z");
});
