// PLATZHALTER für eine echte OpenAI-Integration.
// Aktuell wird auf den Template-Provider zurückgegriffen, damit die App
// auch ohne externe API vollständig funktioniert.
//
// So aktivierst du echte KI später:
//   1. `npm install openai`
//   2. OPENAI_API_KEY in .env setzen, AI_PROVIDER="openai"
//   3. In generate()/analyze() den Prompt an die Chat-Completions-API senden
//      und das JSON-Ergebnis in AnalyzeResult/GenerateResult mappen.

import type { AIProvider, ProviderInput } from "@/lib/ai/provider";
import { templateProvider } from "@/lib/ai/templateProvider";
import { buildAnalysisPrompt, buildGenerationPrompt } from "@/lib/ai/prompt";

export function createOpenAIProvider(): AIProvider {
  const apiKey = process.env.OPENAI_API_KEY;
  const ready = false; // erst auf true setzen, wenn die Integration steht

  return {
    name: "openai",
    ready,
    async analyze(input: ProviderInput) {
      // const prompt = buildAnalysisPrompt(input);
      void buildAnalysisPrompt;
      void apiKey;
      // TODO: echten OpenAI-Call einbauen. Fallback bis dahin:
      return templateProvider.analyze(input);
    },
    async generate(input: ProviderInput) {
      // const prompt = buildGenerationPrompt(input);
      void buildGenerationPrompt;
      // TODO: echten OpenAI-Call einbauen. Fallback bis dahin:
      return templateProvider.generate(input);
    },
  };
}
