// Text-Bausteine & "Voice"-Helfer für die Antwortgenerierung.
// Stellt eine kontext- und tonalitätsabhängige Sprach-Schicht bereit,
// damit Templates nicht selbst du/Sie, Platzhalter & Stil jonglieren müssen.

import type { Formality, GenerationContext, Tonality } from "@/lib/dm/types";
import { PLATFORM_CONFIG } from "@/lib/dm/platformAdapter";

export interface Voice {
  ctx: GenerationContext;
  formality: Formality;
  tonality: Tonality;
  /** Wählt je nach Anrede du/Sie-Variante. */
  f: (du: string, sie: string) => string;
  name?: string;
  greeting: string; // komplette Begrüßungszeile inkl. Name
  offer: string; // Angebotsbezeichnung
  company: string; // Firmen-/Creator-Name
  price?: string; // formatiierter Preis
  cta: string; // Call-to-Action Satz
  link?: string; // Buchungs-/Website-Link
  emoji: (e: string) => string; // Emoji nur ausgeben, wenn Tonalität es zulässt
  sparkle: string; // dezentes Emoji passend zur Tonalität (ggf. leer)
}

function greetWord(v: { formality: Formality; tonality: Tonality }): string {
  if (v.formality === "sie") {
    return v.tonality === "premium" ? "Guten Tag" : "Hallo";
  }
  switch (v.tonality) {
    case "premium":
      return "Hallo";
    case "professionell":
      return "Hallo";
    case "direkt":
      return "Hi";
    case "locker":
      return "Hey";
    default:
      return "Hey";
  }
}

const TONALITY_SPARKLE: Record<Tonality, string> = {
  locker: "🙌",
  freundlich: "😊",
  premium: "✨",
  professionell: "",
  direkt: "",
};

export function buildVoice(ctx: GenerationContext): Voice {
  const formality = ctx.formality ?? "du";
  const tonality = ctx.tonality ?? "freundlich";
  const f = (du: string, sie: string) => (formality === "du" ? du : sie);

  const name = ctx.contactName?.trim() || undefined;
  const greetingBase = greetWord({ formality, tonality });
  const greeting = name ? `${greetingBase} ${name}` : greetingBase;

  const offer = ctx.offer?.trim() || f("mein Angebot", "unser Angebot");
  const company = ctx.company?.trim() || f("ich", "wir");
  const price = ctx.price?.trim() || undefined;
  const link = ctx.bookingLink?.trim() || ctx.website?.trim() || undefined;

  // Emoji nur bei lockeren/freundlichen Tonalitäten verwenden
  const allowEmoji = tonality === "locker" || tonality === "freundlich" || tonality === "premium";
  const emoji = (e: string) => (allowEmoji ? e : "");
  const sparkle = TONALITY_SPARKLE[tonality];

  // CTA bestimmen
  const ctaCustom = ctx.preferredCta?.trim();
  let cta: string;
  if (ctaCustom) {
    cta = ctaCustom;
  } else if (link) {
    cta = f(
      `Buch dir gern direkt einen Slot: ${link}`,
      `Buchen Sie sich gern direkt einen Termin: ${link}`,
    );
  } else {
    cta = f(
      "Sag mir kurz, was dein Ziel ist – dann schlage ich dir die besten nächsten Schritte vor.",
      "Sagen Sie mir kurz, was Ihr Ziel ist – dann schlage ich Ihnen die besten nächsten Schritte vor.",
    );
  }

  return {
    ctx,
    formality,
    tonality,
    f,
    name,
    greeting,
    offer,
    company,
    price,
    cta,
    link,
    emoji,
    sparkle,
  };
}

/** Räumt Whitespace, doppelte Satzzeichen & leere Platzhalterspuren auf. */
export function clean(text: string): string {
  return text
    .replace(/\{[^}]*\}/g, "") // übrig gebliebene Platzhalter entfernen
    .replace(/ {2,}/g, " ")
    .replace(/ +([.,!?])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\(\s*\)/g, "")
    .trim();
}

/** Maximale empfohlene Zeichenanzahl für eine Plattform. */
export function maxLengthFor(platform: GenerationContext["platform"]): number {
  return PLATFORM_CONFIG[platform].maxLength;
}
