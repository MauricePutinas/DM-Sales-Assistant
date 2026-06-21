// AI-Provider-Abstraktion.
// Standard: "template" (regelbasiert, ohne externe API).
// Über die Umgebungsvariable AI_PROVIDER kann später ein echter
// KI-Provider aktiviert werden (openai | claude | deepseek).

import type { AnalyzeResult, GenerateResult, GenerationContext } from "@/lib/dm/types";
import { templateProvider } from "@/lib/ai/templateProvider";
import { createOpenAIProvider } from "@/lib/ai/openaiProvider.placeholder";
import { createClaudeProvider } from "@/lib/ai/claudeProvider.placeholder";
import { createDeepseekProvider } from "@/lib/ai/deepseekProvider.placeholder";

export interface ProviderInput {
  message: string;
  context: GenerationContext;
}

export interface AIProvider {
  /** Eindeutiger Name des Providers. */
  name: string;
  /** Ist ein echter externer Provider korrekt konfiguriert? */
  ready: boolean;
  analyze(input: ProviderInput): Promise<AnalyzeResult>;
  generate(input: ProviderInput): Promise<GenerateResult>;
}

export type ProviderName = "template" | "openai" | "claude" | "deepseek";

export function getProviderName(): ProviderName {
  const p = (process.env.AI_PROVIDER || "template").toLowerCase();
  if (p === "openai" || p === "claude" || p === "deepseek") return p;
  return "template";
}

export function getProvider(): AIProvider {
  switch (getProviderName()) {
    case "openai":
      return createOpenAIProvider();
    case "claude":
      return createClaudeProvider();
    case "deepseek":
      return createDeepseekProvider();
    default:
      return templateProvider;
  }
}
