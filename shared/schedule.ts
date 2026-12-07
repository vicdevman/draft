import type { Cadence } from "./types";

export function isValidTimezone(timezone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}

function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second"),
  };
}

function offsetMs(date: Date, timeZone: string): number {
  const p = zonedParts(date, timeZone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

/** Converts a wall-clock time in a timezone to the matching UTC instant. */
function zonedToUtc(y: number, m: number, d: number, hh: number, mm: number, timeZone: string): Date {
  const wall = Date.UTC(y, m - 1, d, hh, mm);
  const first = wall - offsetMs(new Date(wall), timeZone);
  return new Date(wall - offsetMs(new Date(first), timeZone));
}

/**
 * Next scheduled run strictly after `from`.
 * Weekly desks run on Mondays; weekdays desks run Monday to Friday.
 */
export function nextRunAt(
  schedule: { cadence: Cadence; time: string; timezone: string },
  from: Date = new Date(),
): string {
  const [hh, mm] = schedule.time.split(":").map(Number);
  const today = zonedParts(from, schedule.timezone);

  for (let add = 0; add <= 8; add++) {
    const day = new Date(Date.UTC(today.year, today.month - 1, today.day + add));
    const weekday = day.getUTCDay();
    if (schedule.cadence === "weekly" && weekday !== 1) continue;
    if (schedule.cadence === "weekdays" && (weekday === 0 || weekday === 6)) continue;

    const instant = zonedToUtc(
      day.getUTCFullYear(),
      day.getUTCMonth() + 1,
      day.getUTCDate(),
      hh,
      mm,
      schedule.timezone,
    );
    if (instant.getTime() > from.getTime()) return instant.toISOString();
  }

  throw new Error("could_not_schedule");
}
