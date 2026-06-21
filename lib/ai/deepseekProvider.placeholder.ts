// PLATZHALTER für eine echte DeepSeek-Integration.
// Fällt aktuell auf den Template-Provider zurück.
//
// So aktivierst du echte KI später:
//   1. DEEPSEEK_API_KEY in .env setzen, AI_PROVIDER="deepseek"
//   2. DeepSeek ist OpenAI-kompatibel (Base-URL https://api.deepseek.com).
//      Du kannst das `openai`-SDK mit baseURL nutzen.
//   3. Ergebnis in AnalyzeResult/GenerateResult mappen.

import type { AIProvider, ProviderInput } from "@/lib/ai/provider";
import { templateProvider } from "@/lib/ai/templateProvider";
import { buildAnalysisPrompt, buildGenerationPrompt } from "@/lib/ai/prompt";

export function createDeepseekProvider(): AIProvider {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const ready = false;

  return {
    name: "deepseek",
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
