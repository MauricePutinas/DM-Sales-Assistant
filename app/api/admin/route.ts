import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { seedDatabase } from "@/lib/seedData";
import { getProviderName } from "@/lib/ai/provider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (user.role !== "admin") return null;
  return user;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return fail("Kein Zugriff.", 403);

  const [users, totalReplies, totalConversations, totalFollowUps, totalProfiles, totalExports, leads] =
    await Promise.all([
      prisma.user.findMany({ include: { subscription: true }, orderBy: { createdAt: "asc" } }),
      prisma.generatedReply.count(),
      prisma.dMConversation.count(),
      prisma.followUp.count({ where: { status: "pending" } }),
      prisma.offerProfile.count(),
      prisma.exportLog.count(),
      prisma.lead.findMany({ select: { status: true } }),
    ]);

  const leadsByStatus = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] ?? 0) + 1;
    return acc;
  }, {});

  return ok({
    stats: {
      users: users.length,
      replies: totalReplies,
      conversations: totalConversations,
      followUps: totalFollowUps,
      profiles: totalProfiles,
      exports: totalExports,
      leads: leads.length,
      leadsByStatus,
    },
    users: users.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      role: u.role,
      plan: u.plan,
      usage: u.subscription
        ? { used: u.subscription.usageCount, limit: u.subscription.usageLimit }
        : null,
      createdAt: u.createdAt,
    })),
    system: {
      provider: getProviderName(),
      database: "SQLite (lokal)",
      status: "ok",
      env: process.env.NODE_ENV ?? "development",
    },
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return fail("Kein Zugriff.", 403);

  let body: { action?: string };
  try {
    body = await req.json();
  } catch {
    return fail("Ungültiger Body.", 400);
  }

  if (body.action === "reset_demo") {
    const result = await seedDatabase(prisma);
    return ok({ success: true, result });
  }

  if (body.action === "reset_usage") {
    await prisma.subscription.updateMany({ data: { usageCount: 0 } });
    return ok({ success: true });
  }

  return fail("Unbekannte Aktion.", 400);
}
