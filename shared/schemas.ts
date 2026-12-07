import { z } from "zod";
import { isValidTimezone } from "./schedule";

const domain = z
  .string()
  .trim()
  .toLowerCase()
  .transform((value) => value.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0])
  .pipe(z.string().regex(/^[a-z0-9.-]+\.[a-z]{2,}$/, "Enter domains like example.com"));

export const deskInputSchema = z.object({
  title: z.string().trim().min(3, "Title needs at least 3 characters").max(80),
  intent: z.string().trim().min(20, "The question needs at least 20 characters").max(600),
  topics: z.array(z.string().trim().min(2).max(60)).max(6),
  includeDomains: z.array(domain).max(20),
  excludeDomains: z.array(domain).max(20),
  cadence: z.enum(["daily", "weekdays", "weekly"]),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a delivery time"),
  timezone: z.string().refine(isValidTimezone, "Unknown timezone"),
  depth: z.enum(["quick", "standard", "deep"]),
  voice: z.enum(["wire", "analyst", "executive"]),
  minSources: z.number().int().min(2).max(5),
  visibility: z.enum(["private", "public"]),
  reviewBeforePublish: z.boolean(),
  emailOwner: z.boolean(),
});

export type DeskInput = z.infer<typeof deskInputSchema>;

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name needs at least 2 characters").max(60),
  timezone: z.string().refine(isValidTimezone, "Unknown timezone"),
  emailEnabled: z.boolean(),
});

export const feedbackSchema = z.object({
  briefId: z.string().max(200).nullable(),
  rating: z.enum(["useful", "partial", "not_useful"]).nullable(),
  comment: z.string().trim().max(2000),
  page: z.string().max(300).nullable(),
});
