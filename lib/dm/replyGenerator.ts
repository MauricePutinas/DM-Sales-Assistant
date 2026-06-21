// Antwortgenerator: setzt aus Begrüßung, typ-spezifischem Baustein und
// Call-to-Action plattformgerechte Antwortvarianten zusammen.

import type { Classification, GenerationContext, ReplyVariant } from "@/lib/dm/types";
import { buildVoice, clean, type Voice } from "@/lib/dm/text";
import { adaptText } from "@/lib/dm/platformAdapter";
import { INQUIRY_BODIES } from "@/lib/dm/templates";
import { generateFollowups } from "@/lib/dm/followupGenerator";
import { classify } from "@/lib/dm/classifier";
import { VARIANT_LABELS } from "@/lib/constants";

function assemble(v: Voice, body: string, opts: { cta?: boolean; compact?: boolean } = {}): string {
  let text = `${v.greeting},\n\n${body}`;
  if (opts.cta && v.cta && !body.includes(v.cta) && (!v.link || !body.includes(v.link))) {
    text += `\n\n${v.cta}`;
  }
  return adaptText(clean(text), v.ctx.platform, opts.compact);
}

/**
 * Erzeugt alle Antwortvarianten zu einer Nachricht.
 * @param message Originale eingehende DM (für Klassifizierung, falls nicht übergeben)
 * @param ctx Kontext aus Formular / Angebotsprofil
 * @param classification optional vorab berechnete Klassifizierung
 */
export function generateReplies(
  message: string,
  ctx: GenerationContext,
  classification?: Classification,
): ReplyVariant[] {
  const cls = classification ?? classify(message);
  const v = buildVoice(ctx);
  const bodies = INQUIRY_BODIES[cls.inquiryType] ?? INQUIRY_BODIES.unknown;

  const variants: ReplyVariant[] = [
    {
      type: "short",
      title: VARIANT_LABELS.short.title,
      description: VARIANT_LABELS.short.description,
      content: assemble(v, bodies.short(v), { compact: true }),
    },
    {
      type: "detailed",
      title: VARIANT_LABELS.detailed.title,
      description: VARIANT_LABELS.detailed.description,
      content: assemble(v, bodies.detailed(v), { cta: true }),
    },
    {
      type: "sales",
      title: VARIANT_LABELS.sales.title,
      description: VARIANT_LABELS.sales.description,
      content: assemble(v, bodies.sales(v), { cta: true }),
    },
    {
      type: "consult",
      title: VARIANT_LABELS.consult.title,
      description: VARIANT_LABELS.consult.description,
      content: assemble(v, bodies.consult(v)),
    },
    {
      type: "qualify",
      title: VARIANT_LABELS.qualify.title,
      description: VARIANT_LABELS.qualify.description,
      content: assemble(v, bodies.qualify(v)),
    },
  ];

  return [...variants, ...generateFollowups(ctx)];
}

/** Komplettanalyse + Generierung in einem Schritt. */
export { classify } from "@/lib/dm/classifier";
export { scoreLead } from "@/lib/dm/leadScorer";
