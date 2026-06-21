// Prompt-Bausteine für spätere echte KI-Provider.
// Werden vom Template-Provider nicht benötigt, stehen aber bereit, damit
// die Integration eines echten LLMs nur noch den API-Call ergänzen muss.

import type { ProviderInput } from "@/lib/ai/provider";
import { PLATFORM_HINTS, GOAL_LABELS, TONALITY_LABELS } from "@/lib/constants";
import type { Goal, Tonality } from "@/lib/dm/types";

export const SYSTEM_PROMPT = `Du bist ein erfahrener Sales- und DM-Experte für Creator und Selbstständige.
Du schreibst Antworten auf Social-Media-Direktnachrichten, die natürlich, menschlich und
verkaufsstark sind – ohne aufdringlich oder spammy zu wirken. Du hältst dich strikt an die
gewünschte Tonalität, Anrede (du/Sie) und die Plattform-Gepflogenheiten. Du erfindest keine
Fakten über das Angebot, sondern arbeitest nur mit den gegebenen Infos.`;

function contextBlock(input: ProviderInput): string {
  const c = input.context;
  const lines = [
    `Plattform: ${c.platform} (Stil: ${PLATFORM_HINTS[c.platform]})`,
    `Ziel: ${GOAL_LABELS[c.goal as Goal] ?? c.goal}`,
    `Tonalität: ${TONALITY_LABELS[c.tonality as Tonality] ?? c.tonality}`,
    `Anrede: ${c.formality === "sie" ? "Sie" : "du"}`,
    c.company ? `Anbieter: ${c.company}` : "",
    c.offer ? `Angebot: ${c.offer}` : "",
    c.price ? `Preis: ${c.price}` : "",
    c.audience ? `Zielgruppe: ${c.audience}` : "",
    c.bookingLink ? `Buchungslink: ${c.bookingLink}` : "",
    c.preferredCta ? `Bevorzugter CTA: ${c.preferredCta}` : "",
    c.noGoWords?.length ? `No-Go-Wörter (vermeiden): ${c.noGoWords.join(", ")}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

export function buildAnalysisPrompt(input: ProviderInput): string {
  return `${SYSTEM_PROMPT}

Analysiere die folgende eingehende DM und gib NUR valides JSON zurück mit den Feldern:
inquiryType, sentiment, buyingInterest, urgency, objection, missingInfo (array), leadScore (0-100).

Kontext:
${contextBlock(input)}

Eingehende Nachricht:
"""${input.message}"""`;
}

export function buildGenerationPrompt(input: ProviderInput): string {
  return `${SYSTEM_PROMPT}

Erstelle Antwortvarianten auf die eingehende DM. Gib NUR valides JSON zurück: ein Array
von Objekten mit { type, title, content }. Erzeuge die Typen: short, detailed, sales,
consult, qualify, followup_1, followup_3, followup_7.

Kontext:
${contextBlock(input)}

Eingehende Nachricht:
"""${input.message}"""`;
}
