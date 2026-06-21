import { fail, ok, parseBody } from "@/lib/api";
import { analyzeSchema } from "@/lib/validation";
import { getProvider } from "@/lib/ai/provider";
import { DEFAULT_CONTEXT } from "@/lib/contextBuilder";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, analyzeSchema);
  if (error) return error;

  try {
    const provider = getProvider();
    const result = await provider.analyze({ message: data.message, context: DEFAULT_CONTEXT });
    return ok({ ...result, provider: provider.name });
  } catch (e) {
    console.error("analyze error", e);
    return fail("Analyse fehlgeschlagen.", 500);
  }
}
