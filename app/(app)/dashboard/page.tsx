import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { getUsage } from "@/lib/usage";
import { PageHeader } from "@/components/app/PageHeader";
import { StatCard } from "@/components/app/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { QuickReply } from "@/components/dashboard/QuickReply";
import { IconUsers, IconMessage, IconClock, IconTarget } from "@/components/icons";
import { LEAD_STATUS_COLORS, LEAD_STATUS_LABELS, PLATFORM_EMOJI } from "@/lib/constants";
import type { LeadStatus, Platform } from "@/lib/dm/types";
import { formatLimit, getPlan } from "@/lib/lemonsqueezy";
import { formatDate, relativeDue, truncate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const uid = user.id;
  const now = new Date();

  const [open, answered, won, lost, total, replies, followupsDue, recentLeads, dueList, usage] =
    await Promise.all([
      prisma.lead.count({ where: { userId: uid, status: { notIn: ["won", "lost"] } } }),
      prisma.lead.count({ where: { userId: uid, status: "answered" } }),
      prisma.lead.count({ where: { userId: uid, status: "won" } }),
      prisma.lead.count({ where: { userId: uid, status: "lost" } }),
      prisma.lead.count({ where: { userId: uid } }),
      prisma.generatedReply.count({ where: { userId: uid } }),
      prisma.followUp.count({ where: { userId: uid, status: "pending", dueDate: { lte: now } } }),
      prisma.lead.findMany({ where: { userId: uid }, orderBy: { createdAt: "desc" }, take: 6 }),
      prisma.followUp.findMany({
        where: { userId: uid, status: "pending" },
        include: { lead: true },
        orderBy: { dueDate: "asc" },
        take: 5,
      }),
      getUsage(uid),
    ]);

  const conversion = won + lost > 0 ? Math.round((won / (won + lost)) * 100) : 0;
  const plan = getPlan(user.plan);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Dein Vertriebs-Cockpit – behalte Leads, Follow-ups und Antworten im Blick."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Offene Leads" value={open} icon={<IconUsers className="h-5 w-5" />} tone="cyan" hint="noch nicht abgeschlossen" />
        <StatCard label="Beantwortet" value={answered} icon={<IconMessage className="h-5 w-5" />} tone="electric" />
        <StatCard
          label="Follow-ups fällig"
          value={followupsDue}
          icon={<IconClock className="h-5 w-5" />}
          tone={followupsDue > 0 ? "amber" : "green"}
          hint={followupsDue > 0 ? "jetzt nachfassen!" : "alles erledigt"}
        />
        <StatCard label="Gewonnen" value={won} icon={<IconTarget className="h-5 w-5" />} tone="green" hint={`${conversion}% Conversion`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <QuickReply />

          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Neueste Leads</CardTitle>
              <Link href="/leads" className="text-xs font-medium text-cyan-400 hover:text-cyan-300">
                Alle ansehen →
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {recentLeads.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-slate-500">
                  Noch keine Leads. Generiere deine erste Antwort!
                </p>
              ) : (
                <ul className="divide-y divide-white/5">
                  {recentLeads.map((lead) => (
                    <li key={lead.id} className="flex items-center justify-between gap-3 px-5 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="text-lg">{PLATFORM_EMOJI[lead.platform as Platform] ?? "💬"}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">{lead.name}</p>
                          <p className="truncate text-xs text-slate-500">
                            {truncate(lead.message ?? "", 60)}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden text-xs text-slate-400 sm:inline">{lead.leadScore}</span>
                        <StatusBadge classes={LEAD_STATUS_COLORS[lead.status as LeadStatus]}>
                          {LEAD_STATUS_LABELS[lead.status as LeadStatus] ?? lead.status}
                        </StatusBadge>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Conversion Übersicht */}
          <Card>
            <CardHeader>
              <CardTitle>Conversion Übersicht</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-4xl font-extrabold text-cyan-400">{conversion}%</p>
                  <p className="text-xs text-slate-500">Abschlussquote (gewonnen vs. verloren)</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <MiniStat label="Gesamt" value={total} />
                <MiniStat label="Gewonnen" value={won} tone="text-accent-green" />
                <MiniStat label="Verloren" value={lost} tone="text-accent-red" />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-900/50 px-4 py-3">
                <span className="text-sm text-slate-400">Generierte Antworten</span>
                <span className="text-sm font-semibold text-white">{replies}</span>
              </div>
            </CardContent>
          </Card>

          {/* Abo-Status (Platzhalter) */}
          <Card>
            <CardHeader>
              <CardTitle>Abo-Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Aktueller Plan</span>
                <span className="pill border-cyan-500/30 bg-cyan-500/10 capitalize text-cyan-300">
                  {plan.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Antworten genutzt</span>
                <span className="text-sm font-medium text-white">
                  {usage.used} / {usage.unlimited ? "∞" : formatLimit(usage.limit)}
                </span>
              </div>
              <Link
                href="/pricing"
                className="block rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-center text-sm font-medium text-slate-200 transition hover:border-cyan-500/30 hover:text-white"
              >
                Plan verwalten
              </Link>
              <p className="text-center text-[11px] text-slate-500">Platzhalter – Lemon Squeezy vorbereitet</p>
            </CardContent>
          </Card>

          {/* Follow-ups */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Anstehende Follow-ups</CardTitle>
              <Link href="/followups" className="text-xs font-medium text-cyan-400 hover:text-cyan-300">
                Alle →
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {dueList.length === 0 ? (
                <p className="px-5 py-6 text-center text-sm text-slate-500">Keine offenen Follow-ups 🎉</p>
              ) : (
                <ul className="divide-y divide-white/5">
                  {dueList.map((f) => (
                    <li key={f.id} className="flex items-center justify-between gap-2 px-5 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">{f.lead.name}</p>
                        <p className="text-xs text-slate-500">{formatDate(f.dueDate)}</p>
                      </div>
                      <span
                        className={
                          relativeDue(f.dueDate).includes("fällig")
                            ? "pill border-accent-amber/30 bg-accent-amber/15 text-accent-amber"
                            : "pill border-white/10 bg-white/5 text-slate-400"
                        }
                      >
                        {relativeDue(f.dueDate)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value, tone = "text-white" }: { label: string; value: number; tone?: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-navy-900/50 py-3">
      <p className={`text-xl font-bold ${tone}`}>{value}</p>
      <p className="text-[11px] text-slate-500">{label}</p>
    </div>
  );
}
