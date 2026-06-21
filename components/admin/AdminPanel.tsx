"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/app/StatCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { IconUsers, IconMessage, IconBook, IconDownload, IconShield } from "@/components/icons";
import { LEAD_STATUS_LABELS } from "@/lib/constants";
import { formatLimit } from "@/lib/lemonsqueezy";
import { formatDate } from "@/lib/format";
import type { LeadStatus } from "@/lib/dm/types";

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
  plan: string;
  usage: { used: number; limit: number } | null;
  createdAt: string;
}

interface Stats {
  users: number;
  replies: number;
  conversations: number;
  followUps: number;
  profiles: number;
  exports: number;
  leads: number;
  leadsByStatus: Record<string, number>;
}

interface System {
  provider: string;
  database: string;
  status: string;
  env: string;
}

const PLANS = ["free", "lite", "pro", "business", "agency"];

export function AdminPanel({
  stats,
  users,
  system,
}: {
  stats: Stats;
  users: AdminUser[];
  system: System;
}) {
  const router = useRouter();
  const [busy, setBusy] = React.useState<string | null>(null);
  const [msg, setMsg] = React.useState<string | null>(null);

  async function setPlan(userId: string, plan: string) {
    await fetch("/api/admin/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, plan }),
    });
    router.refresh();
  }

  async function action(name: string) {
    setBusy(name);
    setMsg(null);
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: name }),
    });
    const data = await res.json();
    setBusy(null);
    setMsg(res.ok ? (name === "reset_demo" ? "Demo-Daten neu erstellt." : "Usage zurückgesetzt.") : data.error);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Nutzer" value={stats.users} icon={<IconUsers className="h-5 w-5" />} tone="cyan" />
        <StatCard label="Generierte Antworten" value={stats.replies} icon={<IconMessage className="h-5 w-5" />} tone="electric" />
        <StatCard label="Leads gesamt" value={stats.leads} icon={<IconUsers className="h-5 w-5" />} tone="green" />
        <StatCard label="Exporte" value={stats.exports} icon={<IconDownload className="h-5 w-5" />} tone="violet" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>Systemstatus</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm">
            <Row label="Status" value={<Badge tone="green">{system.status.toUpperCase()}</Badge>} />
            <Row label="AI Provider" value={<Badge tone="cyan">{system.provider}</Badge>} />
            <Row label="Datenbank" value={system.database} />
            <Row label="Umgebung" value={system.env} />
            <Row label="Gespräche" value={String(stats.conversations)} />
            <Row label="Profile" value={String(stats.profiles)} />
            <Row label="Offene Follow-ups" value={String(stats.followUps)} />
          </CardContent>
        </Card>

        {/* Leads by status */}
        <Card>
          <CardHeader>
            <CardTitle>Leads nach Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {Object.keys(LEAD_STATUS_LABELS).map((s) => (
              <div key={s} className="flex items-center justify-between text-sm">
                <span className="text-slate-400">{LEAD_STATUS_LABELS[s as LeadStatus]}</span>
                <span className="font-medium text-white">{stats.leadsByStatus[s] ?? 0}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Demo data */}
        <Card>
          <CardHeader>
            <CardTitle>Demo-Daten verwalten</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-slate-400">
              Setze die Demo-Daten neu auf oder leere die Antwort-Zähler.
            </p>
            <Button variant="secondary" className="w-full" onClick={() => action("reset_demo")} disabled={busy !== null}>
              {busy === "reset_demo" ? "Erstelle …" : "Demo-Daten neu laden"}
            </Button>
            <Button variant="ghost" className="w-full" onClick={() => action("reset_usage")} disabled={busy !== null}>
              {busy === "reset_usage" ? "Setze zurück …" : "Usage zurücksetzen"}
            </Button>
            {msg && <p className="text-center text-xs text-cyan-300">{msg}</p>}
          </CardContent>
        </Card>
      </div>

      {/* Users */}
      <Card className="overflow-hidden">
        <CardHeader className="flex items-center gap-2">
          <IconShield className="h-4 w-4 text-cyan-400" />
          <CardTitle>Nutzerliste</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">Nutzer</th>
                <th className="px-5 py-3 font-medium">Rolle</th>
                <th className="px-5 py-3 font-medium">Nutzung</th>
                <th className="px-5 py-3 font-medium">Plan</th>
                <th className="px-5 py-3 font-medium">Seit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3">
                    <p className="font-medium text-white">{u.name ?? "—"}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={u.role === "admin" ? "violet" : "slate"}>{u.role}</Badge>
                  </td>
                  <td className="px-5 py-3 text-slate-300">
                    {u.usage ? `${u.usage.used} / ${formatLimit(u.usage.limit)}` : "—"}
                  </td>
                  <td className="px-5 py-3">
                    <select
                      value={u.plan}
                      onChange={(e) => setPlan(u.id, e.target.value)}
                      className="cursor-pointer rounded-lg border border-white/10 bg-navy-900 px-2 py-1 text-xs capitalize text-slate-200 outline-none"
                    >
                      {PLANS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-slate-400">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium text-slate-200">{value}</span>
    </div>
  );
}
