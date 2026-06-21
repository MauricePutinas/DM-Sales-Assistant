"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Field";
import { CopyButton } from "@/components/CopyButton";
import { IconDownload, IconClock, IconCheck } from "@/components/icons";
import { PLATFORM_EMOJI, PLATFORM_LABELS } from "@/lib/constants";
import type { Platform } from "@/lib/dm/types";
import { formatDate, relativeDue } from "@/lib/format";

export interface FollowUpRow {
  id: string;
  leadId: string;
  leadName: string;
  platform: string;
  dueDate: string;
  stage: string | null;
  message: string | null;
  overdue: boolean;
}

export function FollowupCenter({ initial }: { initial: FollowUpRow[] }) {
  const router = useRouter();

  if (initial.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-green/15 text-accent-green">
            <IconCheck className="h-7 w-7" />
          </span>
          <h3 className="text-lg font-semibold text-white">Alles erledigt!</h3>
          <p className="mt-1.5 max-w-sm text-sm text-slate-400">
            Aktuell stehen keine Follow-ups an. Neue Follow-ups entstehen automatisch, wenn du Leads
            mit Follow-up-Datum anlegst.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <a
          href="/api/export?type=followups_csv"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <IconDownload className="h-4 w-4" /> Follow-ups exportieren
        </a>
      </div>
      <div className="space-y-3">
        {initial.map((f) => (
          <FollowupItem key={f.id} item={f} onChange={() => router.refresh()} />
        ))}
      </div>
    </div>
  );
}

function FollowupItem({ item, onChange }: { item: FollowUpRow; onChange: () => void }) {
  const [stage, setStage] = React.useState(item.stage ?? "day3");
  const [message, setMessage] = React.useState(item.message ?? "");
  const [loading, setLoading] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  async function generate() {
    setLoading(true);
    try {
      const res = await fetch("/api/followups/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId: item.leadId, stage }),
      });
      const data = await res.json();
      if (res.ok) setMessage(data.message);
    } finally {
      setLoading(false);
    }
  }

  async function setStatus(status: "done" | "skipped") {
    setBusy(true);
    await fetch(`/api/followups/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusy(false);
    onChange();
  }

  return (
    <Card className={item.overdue ? "border-accent-amber/30" : ""}>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{PLATFORM_EMOJI[item.platform as Platform] ?? "💬"}</span>
            <div>
              <p className="font-semibold text-white">{item.leadName}</p>
              <p className="text-xs text-slate-500">{PLATFORM_LABELS[item.platform as Platform] ?? item.platform}</p>
            </div>
          </div>
          <span
            className={`pill ${
              item.overdue
                ? "border-accent-amber/30 bg-accent-amber/15 text-accent-amber"
                : "border-white/10 bg-white/5 text-slate-400"
            }`}
          >
            <IconClock className="h-3.5 w-3.5" /> {relativeDue(item.dueDate)} · {formatDate(item.dueDate)}
          </span>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Select value={stage} onChange={(e) => setStage(e.target.value)} className="sm:w-48">
            <option value="day1">Ton: Tag 1 (Erinnerung)</option>
            <option value="day3">Ton: Tag 3 (Mehrwert)</option>
            <option value="day7">Ton: Tag 7 (letzter Anstoß)</option>
          </Select>
          <Button variant="secondary" onClick={generate} disabled={loading} className="flex-1">
            {loading ? "Generiere …" : "Follow-up-Nachricht generieren"}
          </Button>
        </div>

        {message && (
          <div className="rounded-xl border border-white/10 bg-navy-900/60 p-3">
            <div className="mb-2 flex justify-end">
              <CopyButton text={message} />
            </div>
            <p className="whitespace-pre-wrap text-sm text-slate-200">{message}</p>
          </div>
        )}

        <div className="flex gap-2">
          <Button size="sm" onClick={() => setStatus("done")} disabled={busy}>
            <IconCheck className="h-3.5 w-3.5" /> Als erledigt markieren
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setStatus("skipped")} disabled={busy}>
            Überspringen
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
