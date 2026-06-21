// Lead Scoring 0–100 auf Basis der Klassifizierung + optionalem Kontext.

import type { Classification, LeadScoreResult } from "@/lib/dm/types";

const LEVEL_POINTS = { high: 1, medium: 0.5, low: 0 } as const;

export function scoreLead(
  classification: Classification,
  opts: { messageLength?: number } = {},
): LeadScoreResult {
  const factors: { label: string; impact: number }[] = [];
  let score = 30; // Basiswert

  // Kaufinteresse (max +30)
  const buy = Math.round(LEVEL_POINTS[classification.buyingInterest] * 30);
  score += buy;
  factors.push({ label: `Kaufinteresse: ${labelLevel(classification.buyingInterest)}`, impact: buy });

  // Anfrage-Typ (max +25)
  const typeImpact = inquiryImpact(classification.inquiryType);
  score += typeImpact;
  factors.push({ label: `Anfrage-Typ: ${classification.inquiryLabel}`, impact: typeImpact });

  // Dringlichkeit (max +15)
  const urg = Math.round(LEVEL_POINTS[classification.urgency] * 15);
  score += urg;
  factors.push({ label: `Dringlichkeit: ${labelLevel(classification.urgency)}`, impact: urg });

  // Stimmung (+/- 10)
  const sent =
    classification.sentiment === "positive" ? 10 : classification.sentiment === "negative" ? -10 : 0;
  score += sent;
  factors.push({ label: `Stimmung: ${labelSentiment(classification.sentiment)}`, impact: sent });

  // Einwand vorhanden (-8)
  if (classification.objection) {
    score -= 8;
    factors.push({ label: `Einwand: ${classification.objection}`, impact: -8 });
  }

  // Nachrichtentiefe: längere, konkrete Nachrichten = mehr Ernsthaftigkeit (max +10)
  const len = opts.messageLength ?? 0;
  const depth = len > 200 ? 10 : len > 80 ? 6 : len > 30 ? 3 : 0;
  if (depth > 0) {
    score += depth;
    factors.push({ label: "Konkrete, ausführliche Nachricht", impact: depth });
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { score, label: scoreLabel(score), factors };
}

function inquiryImpact(type: Classification["inquiryType"]): number {
  switch (type) {
    case "interested":
    case "send_offer":
    case "urgent":
      return 25;
    case "appointment":
    case "price":
      return 20;
    case "discount":
      return 14;
    case "info":
    case "help":
      return 12;
    case "cooperation":
      return 10;
    case "too_expensive":
      return 8;
    case "later":
      return 4;
    case "complaint":
      return 2;
    default:
      return 6;
  }
}

function scoreLabel(score: number): string {
  if (score >= 75) return "Heißer Lead 🔥";
  if (score >= 50) return "Warmer Lead";
  if (score >= 30) return "Lauwarm";
  return "Kalter Lead";
}

function labelLevel(l: "high" | "medium" | "low"): string {
  return l === "high" ? "Hoch" : l === "medium" ? "Mittel" : "Niedrig";
}

function labelSentiment(s: "positive" | "neutral" | "negative"): string {
  return s === "positive" ? "Positiv" : s === "negative" ? "Negativ" : "Neutral";
}
