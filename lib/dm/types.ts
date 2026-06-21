// Zentrale Typdefinitionen für die DM-Logik.
// Diese Werte spiegeln die String-Felder im Prisma-Schema wider.

export const PLATFORMS = [
  "instagram",
  "linkedin",
  "tiktok",
  "snapchat",
  "twitter",
  "whatsapp",
  "facebook",
] as const;
export type Platform = (typeof PLATFORMS)[number];

export const INQUIRY_TYPES = [
  "price", // "Was kostet das?"
  "info", // "Hast du mehr Infos?"
  "interested", // "Ich bin interessiert"
  "help", // "Kannst du mir helfen?"
  "too_expensive", // "Zu teuer"
  "later", // "Ich melde mich später"
  "send_offer", // "Schick mir ein Angebot"
  "cooperation", // "Kooperation?"
  "complaint", // "Beschwerde / Reklamation"
  "appointment", // "Termin möglich?"
  "urgent", // "Ich brauche das dringend"
  "discount", // "Kannst du Rabatt geben?"
  "unknown",
] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const GOALS = ["sale", "appointment", "consult", "support", "cooperation"] as const;
export type Goal = (typeof GOALS)[number];

export const TONALITIES = [
  "locker",
  "professionell",
  "direkt",
  "premium",
  "freundlich",
] as const;
export type Tonality = (typeof TONALITIES)[number];

export const FORMALITIES = ["du", "sie"] as const;
export type Formality = (typeof FORMALITIES)[number];

export type Sentiment = "positive" | "neutral" | "negative";
export type Level = "high" | "medium" | "low";

export const VARIANT_TYPES = [
  "short",
  "detailed",
  "sales",
  "consult",
  "qualify",
  "followup_1",
  "followup_3",
  "followup_7",
] as const;
export type VariantType = (typeof VARIANT_TYPES)[number];

export const LEAD_STATUSES = [
  "new",
  "answered",
  "followup_due",
  "meeting",
  "won",
  "lost",
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

/** Kontext, der aus dem Angebotsprofil / Formular in die Generierung fließt. */
export interface GenerationContext {
  platform: Platform;
  goal: Goal;
  tonality: Tonality;
  formality: Formality;
  niche?: string;
  contactName?: string;
  // Angebots-Infos
  company?: string;
  offer?: string;
  price?: string;
  bookingLink?: string;
  website?: string;
  preferredCta?: string;
  audience?: string;
  noGoWords?: string[];
}

/** Ergebnis der Klassifizierung einer eingehenden DM. */
export interface Classification {
  inquiryType: InquiryType;
  inquiryLabel: string;
  sentiment: Sentiment;
  buyingInterest: Level;
  urgency: Level;
  objection: string | null;
  missingInfo: string[];
  keywords: string[];
  confidence: number; // 0..1
}

/** Lead-Score inkl. Begründung. */
export interface LeadScoreResult {
  score: number; // 0..100
  label: string; // z.B. "Heißer Lead"
  factors: { label: string; impact: number }[];
}

/** Eine einzelne generierte Antwortvariante. */
export interface ReplyVariant {
  type: VariantType;
  title: string;
  description: string;
  content: string;
  /** Bei Follow-ups: Tag-Versatz (1/3/7). */
  dayOffset?: number;
}

export interface AnalyzeResult {
  classification: Classification;
  leadScore: LeadScoreResult;
}

export interface GenerateResult extends AnalyzeResult {
  variants: ReplyVariant[];
  platform: Platform;
}
