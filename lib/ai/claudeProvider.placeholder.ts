// PLATZHALTER für eine echte Anthropic-Claude-Integration.
// Fällt aktuell auf den Template-Provider zurück.
//
// So aktivierst du echte KI später:
//   1. `npm install @anthropic-ai/sdk`
//   2. ANTHROPIC_API_KEY in .env setzen, AI_PROVIDER="claude"
//   3. In generate()/analyze() die Messages-API aufrufen (z.B. Modell
//      "claude-opus-4-8" oder "claude-sonnet-4-6") und das Ergebnis mappen.

import type { AIProvider, ProviderInput } from "@/lib/ai/provider";
import { templateProvider } from "@/lib/ai/templateProvider";
import { buildAnalysisPrompt, buildGenerationPrompt } from "@/lib/ai/prompt";

export function createClaudeProvider(): AIProvider {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const ready = false;

  return {
    name: "claude",
    ready,
    async analyze(input: ProviderInput) {
      void buildAnalysisPrompt;
      void apiKey;
      return templateProvider.analyze(input);
    },
    async generate(input: ProviderInput) {
      void buildGenerationPrompt;
      return templateProvider.generate(input);
    },
  };
}
