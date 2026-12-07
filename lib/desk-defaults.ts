import type { DeskInput } from "@/shared/schemas";

export const timezoneList = () => ["UTC", ...Intl.supportedValuesOf("timeZone").filter((zone) => zone !== "UTC")];

export const newDeskDefaults = (timezone: string): DeskInput => ({
  title: "",
  intent: "",
  topics: [],
  includeDomains: [],
  excludeDomains: [],
  cadence: "weekly",
  time: "07:00",
  timezone,
  depth: "standard",
  voice: "analyst",
  minSources: 3,
  visibility: "private",
  reviewBeforePublish: true,
  emailOwner: true,
});
