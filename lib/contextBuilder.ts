// Baut aus API-Eingaben (+ optionalem Angebotsprofil) den GenerationContext.

import type { GenerationContext } from "@/lib/dm/types";
import type { GenerateInput } from "@/lib/validation";
import { parseJsonArray } from "@/lib/format";
import type { OfferProfile } from "@prisma/client";

export function buildContext(input: GenerateInput, profile?: OfferProfile | null): GenerationContext {
  return {
    platform: input.platform as GenerationContext["platform"],
    goal: input.goal as GenerationContext["goal"],
    tonality: (input.tonality ?? profile?.tonality ?? "freundlich") as GenerationContext["tonality"],
    formality: (input.formality ?? profile?.formality ?? "du") as GenerationContext["formality"],
    niche: input.niche ?? profile?.niche ?? undefined,
    contactName: input.contactName || undefined,
    company: input.company ?? profile?.name ?? undefined,
    offer: input.offer ?? profile?.offer ?? undefined,
    price: input.price ?? profile?.priceRange ?? undefined,
    bookingLink: input.bookingLink ?? profile?.bookingLink ?? undefined,
    website: input.website ?? profile?.website ?? undefined,
    preferredCta: input.preferredCta ?? profile?.preferredCta ?? undefined,
    audience: input.audience ?? profile?.audience ?? undefined,
    noGoWords: input.noGoWords ?? (profile ? parseJsonArray(profile.noGoWords) : undefined),
  };
}

export const DEFAULT_CONTEXT: GenerationContext = {
  platform: "instagram",
  goal: "sale",
  tonality: "freundlich",
  formality: "du",
};
