// UI-Labels & Auswahllisten (deutsch) für die gesamte App.

import type {
  Formality,
  Goal,
  InquiryType,
  LeadStatus,
  Platform,
  Tonality,
  VariantType,
} from "@/lib/dm/types";

export const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  snapchat: "Snapchat",
  twitter: "X / Twitter",
  whatsapp: "WhatsApp",
  facebook: "Facebook",
};

export const PLATFORM_EMOJI: Record<Platform, string> = {
  instagram: "📸",
  linkedin: "💼",
  tiktok: "🎵",
  snapchat: "👻",
  twitter: "🐦",
  whatsapp: "💬",
  facebook: "👍",
};

export const PLATFORM_HINTS: Record<Platform, string> = {
  instagram: "locker, kurz, sympathisch",
  linkedin: "professionell, klar, Business-Kontext",
  tiktok: "kurz, direkt, casual",
  snapchat: "extrem kurz, leicht, jung",
  twitter: "präzise, pointiert",
  whatsapp: "freundlich, verbindlich, menschlich",
  facebook: "freundlich, verbindlich, menschlich",
};

export const GOAL_LABELS: Record<Goal, string> = {
  sale: "Verkauf",
  appointment: "Termin",
  consult: "Beratung",
  support: "Support",
  cooperation: "Kooperation",
};

export const TONALITY_LABELS: Record<Tonality, string> = {
  locker: "Locker",
  professionell: "Professionell",
  direkt: "Direkt",
  premium: "Premium",
  freundlich: "Freundlich",
};

export const FORMALITY_LABELS: Record<Formality, string> = {
  du: "Du",
  sie: "Sie",
};

export const INQUIRY_LABELS: Record<InquiryType, string> = {
  price: "Preisanfrage",
  info: "Info-Anfrage",
  interested: "Interessent",
  help: "Hilfe gesucht",
  too_expensive: "Einwand: zu teuer",
  later: "Vertröstung / später",
  send_offer: "Angebot anfragen",
  cooperation: "Kooperationsanfrage",
  complaint: "Reklamation",
  appointment: "Terminanfrage",
  urgent: "Dringend",
  discount: "Rabattanfrage",
  unknown: "Allgemein",
};

export const VARIANT_LABELS: Record<VariantType, { title: string; description: string }> = {
  short: { title: "Kurze Antwort", description: "Schnell & direkt – ideal zum sofort Senden." },
  detailed: { title: "Ausführliche Antwort", description: "Mehr Kontext & Vertrauen aufbauen." },
  sales: { title: "Direkte Verkaufsantwort", description: "Klar auf den Abschluss ausgerichtet." },
  consult: { title: "Sanfte Beratungsantwort", description: "Hilfreich, ohne Druck." },
  qualify: { title: "Qualifizierungsfrage", description: "Lead vor dem Angebot besser verstehen." },
  followup_1: { title: "Follow-up nach 1 Tag", description: "Freundliche Erinnerung." },
  followup_3: { title: "Follow-up nach 3 Tagen", description: "Mehrwert + sanfter Nudge." },
  followup_7: { title: "Follow-up nach 7 Tagen", description: "Letzter Anstoß / Tür offen lassen." },
};

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Neu",
  answered: "Beantwortet",
  followup_due: "Follow-up fällig",
  meeting: "Termin vereinbart",
  won: "Gewonnen",
  lost: "Verloren",
};

export const LEAD_STATUS_COLORS: Record<LeadStatus, string> = {
  new: "bg-electric-500/15 text-electric-400 border-electric-500/30",
  answered: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  followup_due: "bg-accent-amber/15 text-accent-amber border-accent-amber/30",
  meeting: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  won: "bg-accent-green/15 text-accent-green border-accent-green/30",
  lost: "bg-accent-red/15 text-accent-red border-accent-red/30",
};

export const SCRIPT_CATEGORY_LABELS: Record<string, string> = {
  first_reply: "Erstantwort",
  explain_price: "Preis erklären",
  send_offer: "Angebot schicken",
  suggest_appointment: "Termin vorschlagen",
  objection_price: "Einwand: zu teuer",
  objection_time: "Einwand: keine Zeit",
  objection_thinking: "Einwand: ich überlege noch",
  follow_up: "Nachfassen (nicht nervig)",
  closing_question: "Abschlussfrage",
  polite_rejection: "Absage höflich behandeln",
};

export const NICHE_PRESETS = [
  "KI-Automatisierung",
  "Webdesign",
  "Fitness Coaching",
  "Beauty Studio",
  "Handwerk",
  "Social Media Marketing",
  "Fotografie",
  "Beratung / Consulting",
  "E-Commerce",
  "Immobilien",
  "Sonstiges",
];
