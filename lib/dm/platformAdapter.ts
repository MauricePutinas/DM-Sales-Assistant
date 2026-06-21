// Plattform-Anpassung: Länge, Emoji-Dichte, Stil pro Kanal.

import type { Platform } from "@/lib/dm/types";

export interface PlatformStyle {
  maxLength: number;
  maxSentencesShort: number;
  emoji: "none" | "minimal" | "moderate" | "high";
  style: string;
  /** Bevorzugte lockere Begrüßung (du-Form). */
  greeting: string;
  signoff: string;
}

export const PLATFORM_CONFIG: Record<Platform, PlatformStyle> = {
  instagram: {
    maxLength: 450,
    maxSentencesShort: 2,
    emoji: "moderate",
    style: "locker, kurz, sympathisch",
    greeting: "Hey",
    signoff: "",
  },
  linkedin: {
    maxLength: 800,
    maxSentencesShort: 3,
    emoji: "minimal",
    style: "professionell, klar, Business-Kontext",
    greeting: "Hallo",
    signoff: "Beste Grüße",
  },
  tiktok: {
    maxLength: 220,
    maxSentencesShort: 2,
    emoji: "high",
    style: "kurz, direkt, casual",
    greeting: "Heyy",
    signoff: "",
  },
  snapchat: {
    maxLength: 140,
    maxSentencesShort: 1,
    emoji: "high",
    style: "extrem kurz, leicht, jung",
    greeting: "Heyy",
    signoff: "",
  },
  twitter: {
    maxLength: 280,
    maxSentencesShort: 2,
    emoji: "minimal",
    style: "präzise, pointiert",
    greeting: "Hey",
    signoff: "",
  },
  whatsapp: {
    maxLength: 600,
    maxSentencesShort: 3,
    emoji: "moderate",
    style: "freundlich, verbindlich, menschlich",
    greeting: "Hallo",
    signoff: "",
  },
  facebook: {
    maxLength: 600,
    maxSentencesShort: 3,
    emoji: "moderate",
    style: "freundlich, verbindlich, menschlich",
    greeting: "Hallo",
    signoff: "",
  },
};

const EMOJI_REGEX =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F1E6}-\u{1F1FF}]/gu;

function stripEmojis(text: string): string {
  return text.replace(EMOJI_REGEX, "").replace(/ {2,}/g, " ").replace(/ +\n/g, "\n").trim();
}

/** Reduziert mehrfache Emojis pro Zeile auf ein Maximum. */
function thinEmojis(text: string, maxPerLine: number): string {
  return text
    .split("\n")
    .map((line) => {
      let count = 0;
      return line.replace(EMOJI_REGEX, (m) => {
        count += 1;
        return count <= maxPerLine ? m : "";
      });
    })
    .join("\n")
    .replace(/ {2,}/g, " ");
}

function splitSentences(text: string): string[] {
  // an Satzenden und Zeilenumbrüchen splitten, Inhalt erhalten
  return text
    .replace(/\n+/g, " \n")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function truncateToLength(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastBreak = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (lastBreak > max * 0.5) return cut.slice(0, lastBreak + 1).trim();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim() + " …";
}

/**
 * Passt einen fertigen Antworttext an die Plattform an.
 * @param compact erzwingt eine besonders kurze Variante (z.B. "short").
 */
export function adaptText(text: string, platform: Platform, compact = false): string {
  const cfg = PLATFORM_CONFIG[platform];
  let out = (text || "").trim();

  // Emoji-Dichte
  if (cfg.emoji === "none") out = stripEmojis(out);
  else if (cfg.emoji === "minimal") out = thinEmojis(stripExtra(out), 1);
  else if (cfg.emoji === "moderate") out = thinEmojis(out, 2);

  // Kompakte Variante: auf wenige Sätze kürzen
  if (compact) {
    const sentences = splitSentences(out);
    out = sentences.slice(0, cfg.maxSentencesShort).join(" ");
  }

  // Längenlimit
  out = truncateToLength(out, cfg.maxLength);

  return out.trim();
}

// Für LinkedIn/Twitter: dekorative Emojis weitgehend entfernen, aber Text behalten
function stripExtra(text: string): string {
  return text;
}

export function platformMaxLength(platform: Platform): number {
  return PLATFORM_CONFIG[platform].maxLength;
}
