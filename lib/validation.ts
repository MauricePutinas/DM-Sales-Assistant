// Zod-Schemas für alle API-Eingaben (Input Validation).

import { z } from "zod";
import {
  FORMALITIES,
  GOALS,
  INQUIRY_TYPES,
  LEAD_STATUSES,
  PLATFORMS,
  TONALITIES,
} from "@/lib/dm/types";

function tuple(arr: readonly string[]): [string, ...string[]] {
  return arr as unknown as [string, ...string[]];
}

export const platformEnum = z.enum(tuple([...PLATFORMS]));
export const goalEnum = z.enum(tuple([...GOALS]));
export const tonalityEnum = z.enum(tuple([...TONALITIES]));
export const formalityEnum = z.enum(tuple([...FORMALITIES]));
export const leadStatusEnum = z.enum(tuple([...LEAD_STATUSES]));
export const inquiryEnum = z.enum(tuple([...INQUIRY_TYPES]));

export const analyzeSchema = z.object({
  message: z.string().min(2, "Bitte eine Nachricht eingeben.").max(5000),
});

export const generateSchema = z.object({
  message: z.string().min(2, "Bitte eine Nachricht eingeben.").max(5000),
  platform: platformEnum.default("instagram"),
  goal: goalEnum.default("sale"),
  tonality: tonalityEnum.default("freundlich"),
  formality: formalityEnum.default("du"),
  niche: z.string().max(120).optional(),
  contactName: z.string().max(120).optional(),
  company: z.string().max(160).optional(),
  offer: z.string().max(400).optional(),
  price: z.string().max(120).optional(),
  bookingLink: z.string().max(400).optional(),
  website: z.string().max(400).optional(),
  preferredCta: z.string().max(400).optional(),
  audience: z.string().max(300).optional(),
  noGoWords: z.array(z.string()).optional(),
  profileId: z.string().optional(),
  saveAsLead: z.boolean().optional(),
});

export const leadCreateSchema = z.object({
  name: z.string().min(1, "Name fehlt.").max(160),
  platform: platformEnum,
  message: z.string().max(5000).optional(),
  status: leadStatusEnum.default("new"),
  inquiryType: z.string().max(40).optional(),
  leadScore: z.number().int().min(0).max(100).default(0),
  notes: z.string().max(2000).optional(),
  nextAction: z.string().max(400).optional(),
  followUpDate: z.string().optional().nullable(),
});

export const leadUpdateSchema = z.object({
  name: z.string().min(1).max(160).optional(),
  platform: platformEnum.optional(),
  message: z.string().max(5000).optional(),
  status: leadStatusEnum.optional(),
  inquiryType: z.string().max(40).optional(),
  leadScore: z.number().int().min(0).max(100).optional(),
  notes: z.string().max(2000).optional(),
  nextAction: z.string().max(400).optional(),
  followUpDate: z.string().optional().nullable(),
});

export const followUpCreateSchema = z.object({
  leadId: z.string().min(1),
  dueDate: z.string().min(1),
  stage: z.enum(tuple(["day1", "day3", "day7"])).optional(),
  message: z.string().max(5000).optional(),
});

export const followUpUpdateSchema = z.object({
  status: z.enum(tuple(["pending", "done", "skipped"])).optional(),
  dueDate: z.string().optional(),
  message: z.string().max(5000).optional(),
});

export const scriptCreateSchema = z.object({
  category: z.string().min(1).max(60),
  title: z.string().min(1).max(160),
  platform: z.string().max(40).default("all"),
  tonality: z.string().max(40).default("freundlich"),
  formality: z.string().max(10).default("du"),
  content: z.string().min(1).max(5000),
  tags: z.array(z.string()).optional(),
});

export const profileSchema = z.object({
  name: z.string().min(1, "Name fehlt.").max(160),
  offer: z.string().min(1, "Angebot fehlt.").max(400),
  audience: z.string().max(300).optional(),
  priceRange: z.string().max(120).optional(),
  bookingLink: z.string().max(400).optional(),
  website: z.string().max(400).optional(),
  preferredCta: z.string().max(400).optional(),
  tonality: tonalityEnum.default("freundlich"),
  formality: formalityEnum.default("du"),
  niche: z.string().max(120).optional(),
  noGoWords: z.array(z.string()).optional(),
  commonReplies: z.array(z.string()).optional(),
  isDefault: z.boolean().optional(),
});

export const setPlanSchema = z.object({
  userId: z.string().min(1),
  plan: z.enum(tuple(["free", "lite", "pro", "business", "agency"])),
});

export type GenerateInput = z.infer<typeof generateSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type LeadCreateInput = z.infer<typeof leadCreateSchema>;
