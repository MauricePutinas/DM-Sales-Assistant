import { fail, ok, parseBody } from "@/lib/api";
import { setPlanSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { getReplyLimit } from "@/lib/lemonsqueezy";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const admin = await getCurrentUser();
  if (admin.role !== "admin") return fail("Kein Zugriff.", 403);

  const { data, error } = await parseBody(req, setPlanSchema);
  if (error) return error;

  const target = await prisma.user.findUnique({ where: { id: data.userId } });
  if (!target) return fail("Nutzer nicht gefunden.", 404);

  await prisma.user.update({ where: { id: data.userId }, data: { plan: data.plan } });
  await prisma.subscription.upsert({
    where: { userId: data.userId },
    update: { plan: data.plan, usageLimit: getReplyLimit(data.plan) },
    create: {
      userId: data.userId,
      plan: data.plan,
      status: "active",
      usageLimit: getReplyLimit(data.plan),
    },
  });

  return ok({ success: true, plan: data.plan });
}
