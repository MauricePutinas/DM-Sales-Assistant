"use client";

import * as React from "react";
import Link from "next/link";
import { Textarea, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/CopyButton";
import { Badge } from "@/components/ui/Badge";
import { PLATFORM_LABELS } from "@/lib/constants";
import { PLATFORMS } from "@/lib/dm/types";
import type { ReplyVariant } from "@/lib/dm/types";

export function QuickReply() {
  const [message, setMessage] = React.useState("");
  const [platform, setPlatform] = React.useState("instagram");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [variants, setVariants] = React.useState<ReplyVariant[] | null>(null);
  const [score, setScore] = React.useState<number | null>(null);

  async function generate() {
    if (message.trim().length < 2) {
      setError("Bitte eine Nachricht eingeben.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, platform, goal: "sale", tonality: "freundlich", formality: "du" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Fehler bei der Generierung.");
        setVariants(null);
        return;
      }
      setVariants(data.variants.filter((v: ReplyVariant) => ["short", "detailed", "sales"].includes(v.type)));
      setScore(data.leadScore?.score ?? null);
    } catch {
      setError("Netzwerkfehler. Bitte erneut versuchen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Schnell-Antwort</h3>
        <Link href="/analyzer" className="text-xs font-medium text-cyan-400 hover:text-cyan-300">
          Voller Analyzer →
        </Link>
      </div>

      <Textarea
        rows={3}
        placeholder="DM hier einfügen … z.B. „Hey, was kostet das?“"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <Select value={platform} onChange={(e) => setPlatform(e.target.value)} className="sm:w-44">
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {PLATFORM_LABELS[p]}
            </option>
          ))}
        </Select>
        <Button onClick={generate} disabled={loading} className="flex-1">
          {loading ? "Generiere …" : "Antwort generieren"}
        </Button>
      </div>

      {error && (
        <p className="mt-3 rounded-lg border border-accent-red/30 bg-accent-red/10 px-3 py-2 text-sm text-accent-red">
          {error}
        </p>
      )}

      {variants && (
        <div className="mt-4 space-y-3">
          {score !== null && (
            <Badge tone={score >= 70 ? "green" : score >= 45 ? "amber" : "slate"}>
              Lead Score: {score}/100
            </Badge>
          )}
          {variants.map((v) => (
            <div key={v.type} className="rounded-xl border border-white/10 bg-navy-900/60 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-cyan-300">{v.title}</span>
                <CopyButton text={v.content} size="xs" />
              </div>
              <p className="whitespace-pre-wrap text-sm text-slate-300">{v.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
