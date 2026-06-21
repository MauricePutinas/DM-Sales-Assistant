import { ok } from "@/lib/api";
import { getCurrentUser } from "@/lib/user";
import { getUsage } from "@/lib/usage";
import { getProviderName } from "@/lib/ai/provider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  const usage = await getUsage(user.id);
  return ok({
    usage: { ...usage, remaining: Number.isFinite(usage.remaining) ? usage.remaining : null },
    plan: user.plan,
    provider: getProviderName(),
  });
}
