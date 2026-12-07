import type { Cadence, Desk } from "@/shared/types";

export function formatDateTime(iso: string | null, timezone = "UTC") {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDate(iso: string | null, timezone = "UTC") {
  if (!iso) return "Date unknown";
  return new Intl.DateTimeFormat("en-GB", { timeZone: timezone, day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso),
  );
}

const CADENCE: Record<Cadence, string> = { daily: "Daily", weekdays: "Weekdays", weekly: "Mondays" };

export const cadenceLabel = (desk: Pick<Desk, "cadence" | "time">) => `${CADENCE[desk.cadence]} · ${desk.time}`;

export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]!.toUpperCase()).join("") || "?";

export const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;
