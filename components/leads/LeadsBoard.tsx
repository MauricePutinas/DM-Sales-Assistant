"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select, FieldGroup } from "@/components/ui/Field";
import { StatusBadge } from "@/components/ui/Badge";
import { IconDownload } from "@/components/icons";
import { LEAD_STATUS_COLORS, LEAD_STATUS_LABELS, PLATFORM_EMOJI, PLATFORM_LABELS } from "@/lib/constants";
import { LEAD_STATUSES, PLATFORMS } from "@/lib/dm/types";
import type { LeadStatus, Platform } from "@/lib/dm/types";
import { formatDate, truncate } from "@/lib/format";

export interface LeadRow {
  id: string;
  name: string;
  platform: string;
  message: string | null;
  status: string;
  inquiryType: string | null;
  leadScore: number;
  notes: string | null;
  nextAction: string | null;
  followUpDate: string | null;
  createdAt: string;
}

const FILTERS: { key: string; label: string }[] = [
  { key: "all", label: "Alle" },
  ...LEAD_STATUSES.map((s) => ({ key: s, label: LEAD_STATUS_LABELS[s] })),
];

const EMPTY: Partial<LeadRow> = {
  name: "",
  platform: "instagram",
  message: "",
  status: "new",
  leadScore: 0,
  notes: "",
  nextAction: "",
  followUpDate: "",
};

export function LeadsBoard({ initialLeads }: { initialLeads: LeadRow[] }) {
  const router = useRouter();
  const [filter, setFilter] = React.useState("all");
  const [editing, setEditing] = React.useState<Partial<LeadRow> | null>(null);
  const [isNew, setIsNew] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const leads = filter === "all" ? initialLeads : initialLeads.filter((l) => l.status === filter);

  async function changeStatus(id: string, status: string) {
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  async function save() {
    if (!editing) return;
    if (!editing.name?.trim()) return;
    setSaving(true);
    const payload = {
      name: editing.name,
      platform: editing.platform,
      message: editing.message || undefined,
      status: editing.status,
      leadScore: Number(editing.leadScore) || 0,
      notes: editing.notes || undefined,
      nextAction: editing.nextAction || undefined,
      followUpDate: editing.followUpDate || null,
    };
    if (isNew) {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch(`/api/leads/${editing.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setSaving(false);
    setEditing(null);
    router.refresh();
  }

  async function remove() {
    if (!editing?.id) return;
    if (!confirm("Diesen Lead wirklich löschen?")) return;
    await fetch(`/api/leads/${editing.id}`, { method: "DELETE" });
    setEditing(null);
    router.refresh();
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const count = f.key === "all" ? initialLeads.length : initialLeads.filter((l) => l.status === f.key).length;
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  filter === f.key
                    ? "bg-cyan-500/20 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.3)]"
                    : "bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                {f.label} <span className="ml-1 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          <a
            href="/api/export?type=leads_csv"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <IconDownload className="h-4 w-4" /> CSV Export
          </a>
          <Button
            size="md"
            onClick={() => {
              setEditing({ ...EMPTY });
              setIsNew(true);
            }}
          >
            + Neuer Lead
          </Button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-medium">Lead</th>
                <th className="px-4 py-3 font-medium">Plattform</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Follow-up</th>
                <th className="px-4 py-3 font-medium">Nächste Aktion</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    Keine Leads in dieser Ansicht.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="transition hover:bg-white/[0.03]">
                    <td className="px-4 py-3">
                      <p className="font-medium text-white">{lead.name}</p>
                      <p className="text-xs text-slate-500">{truncate(lead.message ?? "", 44)}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      <span className="mr-1">{PLATFORM_EMOJI[lead.platform as Platform]}</span>
                      {PLATFORM_LABELS[lead.platform as Platform] ?? lead.platform}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-white">{lead.leadScore}</span>
                      <span className="text-xs text-slate-500">/100</span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => changeStatus(lead.id, e.target.value)}
                        className={`cursor-pointer rounded-lg border bg-transparent px-2 py-1 text-xs font-medium outline-none ${
                          LEAD_STATUS_COLORS[lead.status as LeadStatus]
                        }`}
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-navy-850 text-slate-200">
                            {LEAD_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-slate-400">{lead.followUpDate ? formatDate(lead.followUpDate) : "–"}</td>
                    <td className="px-4 py-3 text-slate-400">{truncate(lead.nextAction ?? "—", 28)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => {
                          setEditing({ ...lead, followUpDate: lead.followUpDate?.slice(0, 10) ?? "" });
                          setIsNew(false);
                        }}
                        className="rounded-lg px-2.5 py-1 text-xs font-medium text-cyan-400 hover:bg-cyan-500/10"
                      >
                        Bearbeiten
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={isNew ? "Neuer Lead" : "Lead bearbeiten"}
        footer={
          <>
            {!isNew && (
              <Button variant="danger" onClick={remove} className="mr-auto">
                Löschen
              </Button>
            )}
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Abbrechen
            </Button>
            <Button onClick={save} disabled={saving}>
              {saving ? "Speichern …" : "Speichern"}
            </Button>
          </>
        }
      >
        {editing && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Name">
                <Input value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </FieldGroup>
              <FieldGroup label="Plattform">
                <Select
                  value={editing.platform ?? "instagram"}
                  onChange={(e) => setEditing({ ...editing, platform: e.target.value })}
                >
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {PLATFORM_LABELS[p]}
                    </option>
                  ))}
                </Select>
              </FieldGroup>
            </div>
            <FieldGroup label="Nachricht">
              <Textarea
                rows={3}
                value={editing.message ?? ""}
                onChange={(e) => setEditing({ ...editing, message: e.target.value })}
              />
            </FieldGroup>
            <div className="grid grid-cols-3 gap-3">
              <FieldGroup label="Status">
                <Select value={editing.status ?? "new"} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {LEAD_STATUS_LABELS[s]}
                    </option>
                  ))}
                </Select>
              </FieldGroup>
              <FieldGroup label="Lead Score">
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={editing.leadScore ?? 0}
                  onChange={(e) => setEditing({ ...editing, leadScore: Number(e.target.value) })}
                />
              </FieldGroup>
              <FieldGroup label="Follow-up Datum">
                <Input
                  type="date"
                  value={editing.followUpDate ?? ""}
                  onChange={(e) => setEditing({ ...editing, followUpDate: e.target.value })}
                />
              </FieldGroup>
            </div>
            <FieldGroup label="Nächste Aktion">
              <Input
                value={editing.nextAction ?? ""}
                onChange={(e) => setEditing({ ...editing, nextAction: e.target.value })}
                placeholder="z.B. Angebot nachfassen"
              />
            </FieldGroup>
            <FieldGroup label="Notizen">
              <Textarea
                rows={3}
                value={editing.notes ?? ""}
                onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
              />
            </FieldGroup>
          </div>
        )}
      </Modal>
    </div>
  );
}
