// Standard-Provider: regelbasiert, vollständig lokal, ohne externe API.

import type { AIProvider, ProviderInput } from "@/lib/ai/provider";
import { classify } from "@/lib/dm/classifier";
import { scoreLead } from "@/lib/dm/leadScorer";
import { generateReplies } from "@/lib/dm/replyGenerator";

export const templateProvider: AIProvider = {
  name: "template",
  ready: true,
  async analyze({ message }: ProviderInput) {
    const classification = classify(message);
    const leadScore = scoreLead(classification, { messageLength: (message || "").length });
    return { classification, leadScore };
  },
  async generate({ message, context }: ProviderInput) {
    const classification = classify(message);
    const leadScore = scoreLead(classification, { messageLength: (message || "").length });
    const variants = generateReplies(message, context, classification);
    return { classification, leadScore, variants, platform: context.platform };
  },
};
