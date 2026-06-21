import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { getProviderName } from "@/lib/ai/provider";
import { PageHeader } from "@/components/app/PageHeader";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { Card, CardContent } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (user.role !== "admin") {
    return (
      <div>
        <PageHeader title="Admin" />
        <Card>
          <CardContent className="py-12 text-center text-slate-400">
            Kein Zugriff. Dieser Bereich ist nur für Administratoren.
          </CardContent>
        </Card>
      </div>
    );
  }

  const [users, replies, conversations, followUps, profiles, exports, leads] = await Promise.all([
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

  return (
    <div>
      <PageHeader title="Adminbereich" subtitle="Nutzer, Statistiken, Demo-Daten & Systemstatus." />
      <AdminPanel
        stats={{
          users: users.length,
          replies,
          conversations,
          followUps,
          profiles,
          exports,
          leads: leads.length,
          leadsByStatus,
        }}
        users={users.map((u) => ({
          id: u.id,
          email: u.email,
          name: u.name,
          role: u.role,
          plan: u.plan,
          usage: u.subscription
            ? { used: u.subscription.usageCount, limit: u.subscription.usageLimit }
            : null,
          createdAt: u.createdAt.toISOString(),
        }))}
        system={{
          provider: getProviderName(),
          database: "SQLite (lokal)",
          status: "ok",
          env: process.env.NODE_ENV ?? "development",
        }}
      />
    </div>
  );
}
