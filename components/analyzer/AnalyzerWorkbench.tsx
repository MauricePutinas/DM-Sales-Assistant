"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input, Textarea, Select, Label, FieldGroup } from "@/components/ui/Field";
import { CopyButton } from "@/components/CopyButton";
import { IconWand, IconDownload, IconTarget, IconCheck } from "@/components/icons";
import { PLATFORM_LABELS, GOAL_LABELS, TONALITY_LABELS, NICHE_PRESETS } from "@/lib/constants";
import { PLATFORMS, GOALS, TONALITIES } from "@/lib/dm/types";
import type { AnalyzeResult, GenerateResult, ReplyVariant } from "@/lib/dm/types";

interface ProfileOption {
  id: string;
  name: string;
  offer: string;
  priceRange: string | null;
  tonality: string;
  formality: string;
  niche: string | null;
}

type Result = GenerateResult & { conversationId?: string; leadId?: string | null };

const LEVEL_LABEL: Record<string, string> = { high: "Hoch", medium: "Mittel", low: "Niedrig" };
const LEVEL_TONE: Record<string, "green" | "amber" | "slate"> = {
  high: "green",
  medium: "amber",
  low: "slate",
};
const SENTIMENT: Record<string, { label: string; tone: "green" | "amber" | "red" }> = {
  positive: { label: "Positiv", tone: "green" },
  neutral: { label: "Neutral", tone: "amber" },
  negative: { label: "Negativ", tone: "red" },
};

export function AnalyzerWorkbench({
  profiles,
  initialMessage = "",
}: {
  profiles: ProfileOption[];
  initialMessage?: string;
}) {
  const defaultProfile = profiles[0];
  const [message, setMessage] = React.useState(initialMessage);
  const [platform, setPlatform] = React.useState("instagram");
  const [profileId, setProfileId] = React.useState(defaultProfile?.id ?? "");
  const [goal, setGoal] = React.useState("sale");
  const [tonality, setTonality] = React.useState(defaultProfile?.tonality ?? "freundlich");
  const [formality, setFormality] = React.useState(defaultProfile?.formality ?? "du");
  const [niche, setNiche] = React.useState(defaultProfile?.niche ?? "");
  const [contactName, setContactName] = React.useState("");
  const [offer, setOffer] = React.useState(defaultProfile?.offer ?? "");
  const [price, setPrice] = React.useState(defaultProfile?.priceRange ?? "");
  const [saveAsLead, setSaveAsLead] = React.useState(false);

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<Result | null>(null);

  function applyProfile(id: string) {
    setProfileId(id);
    const p = profiles.find((x) => x.id === id);
    if (p) {
      setOffer(p.offer);
      setPrice(p.priceRange ?? "");
      setTonality(p.tonality);
      setFormality(p.formality);
      if (p.niche) setNiche(p.niche);
    }
  }

  async function run() {
    if (message.trim().length < 2) {
      setError("Bitte zuerst eine Nachricht einfügen.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          platform,
          goal,
          tonality,
          formality,
          niche: niche || undefined,
          contactName: contactName || undefined,
          offer: offer || undefined,
          price: price || undefined,
          profileId: profileId || undefined,
          saveAsLead,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Fehler bei der Generierung.");
        setResult(null);
        return;
      }
      setResult(data as Result);
    } catch {
      setError("Netzwerkfehler. Bitte erneut versuchen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Eingabe */}
      <div className="lg:col-span-2">
        <Card className="lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle>Eingehende DM</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FieldGroup label="Nachricht" hint="Füge die DM deines Interessenten ein.">
              <Textarea
                rows={5}
                placeholder="z.B. „Hey! Klingt interessant, aber was kostet das eigentlich?“"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </FieldGroup>

            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Plattform">
                <Select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {PLATFORM_LABELS[p]}
                    </option>
                  ))}
                </Select>
              </FieldGroup>
              <FieldGroup label="Ziel">
                <Select value={goal} onChange={(e) => setGoal(e.target.value)}>
                  {GOALS.map((g) => (
                    <option key={g} value={g}>
                      {GOAL_LABELS[g]}
                    </option>
                  ))}
                </Select>
              </FieldGroup>
            </div>

            {profiles.length > 0 && (
              <FieldGroup label="Angebotsprofil" hint="Übernimmt Angebot, Preis & Ton automatisch.">
                <Select value={profileId} onChange={(e) => applyProfile(e.target.value)}>
                  <option value="">Kein Profil</option>
                  {profiles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </Select>
              </FieldGroup>
            )}

            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Tonalität">
                <Select value={tonality} onChange={(e) => setTonality(e.target.value)}>
                  {TONALITIES.map((t) => (
                    <option key={t} value={t}>
                      {TONALITY_LABELS[t]}
                    </option>
                  ))}
                </Select>
              </FieldGroup>
              <FieldGroup label="Anrede">
                <Select value={formality} onChange={(e) => setFormality(e.target.value)}>
                  <option value="du">Du</option>
                  <option value="sie">Sie</option>
                </Select>
              </FieldGroup>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Branche / Nische">
                <Input
                  list="niche-list"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="z.B. Webdesign"
                />
                <datalist id="niche-list">
                  {NICHE_PRESETS.map((n) => (
                    <option key={n} value={n} />
                  ))}
                </datalist>
              </FieldGroup>
              <FieldGroup label="Name des Kontakts">
                <Input value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="optional" />
              </FieldGroup>
            </div>

            <FieldGroup label="Angebot / Dienstleistung">
              <Input value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="z.B. KI-Automatisierung für DMs" />
            </FieldGroup>

            <FieldGroup label="Preis (optional)">
              <Input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="z.B. ab 990 €" />
            </FieldGroup>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-navy-900/50 px-3.5 py-3">
              <input
                type="checkbox"
                checked={saveAsLead}
                onChange={(e) => setSaveAsLead(e.target.checked)}
                className="h-4 w-4 accent-cyan-500"
              />
              <span className="text-sm text-slate-300">Direkt als Lead in der Pipeline speichern</span>
            </label>

            {error && (
              <p className="rounded-lg border border-accent-red/30 bg-accent-red/10 px-3 py-2 text-sm text-accent-red">
                {error}
              </p>
            )}

            <Button onClick={run} disabled={loading} size="lg" className="w-full">
              <IconWand className="h-4 w-4" />
              {loading ? "Analysiere & generiere …" : "Analysieren & Antworten generieren"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Ergebnis */}
      <div className="space-y-6 lg:col-span-3">
        {!result && !loading && <EmptyResult />}
        {loading && <LoadingResult />}
        {result && (
          <>
            <AnalysisPanel analysis={result} />
            {result.leadId && (
              <div className="flex items-center gap-2 rounded-xl border border-accent-green/30 bg-accent-green/10 px-4 py-3 text-sm text-accent-green">
                <IconCheck className="h-4 w-4" /> Als Lead in der Pipeline gespeichert.
              </div>
            )}
            <VariantsPanel variants={result.variants} conversationId={result.conversationId} />
          </>
        )}
      </div>
    </div>
  );
}

function AnalysisPanel({ analysis }: { analysis: AnalyzeResult }) {
  const c = analysis.classification;
  const s = analysis.leadScore;
  const sentiment = SENTIMENT[c.sentiment];
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Analyse</CardTitle>
        <Badge tone="cyan">{c.inquiryLabel}</Badge>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Metric label="Stimmung" value={sentiment.label} tone={sentiment.tone} />
          <Metric label="Kaufinteresse" value={LEVEL_LABEL[c.buyingInterest]} tone={LEVEL_TONE[c.buyingInterest]} />
          <Metric label="Dringlichkeit" value={LEVEL_LABEL[c.urgency]} tone={LEVEL_TONE[c.urgency]} />
          <Metric label="Einwand" value={c.objection ?? "Keiner"} tone={c.objection ? "red" : "green"} />
        </div>

        {/* Lead Score */}
        <div className="rounded-xl border border-white/10 bg-navy-900/50 p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <IconTarget className="h-4 w-4 text-cyan-400" /> Lead Score
            </span>
            <span className="text-sm font-bold text-white">
              {s.score}/100 · {s.label}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-electric-500"
              style={{ width: `${s.score}%` }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {s.factors.slice(0, 4).map((f, i) => (
              <span
                key={i}
                className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-slate-400"
              >
                {f.label} {f.impact >= 0 ? "+" : ""}
                {f.impact}
              </span>
            ))}
          </div>
        </div>

        {c.missingInfo.length > 0 && (
          <div>
            <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-slate-400">
              Fehlende Infos – das solltest du noch erfragen
            </p>
            <ul className="space-y-1">
              {c.missingInfo.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone: "green" | "amber" | "red" | "slate" }) {
  return (
    <div className="rounded-xl border border-white/10 bg-navy-900/50 p-3">
      <p className="text-[11px] uppercase tracking-wide text-slate-500">{label}</p>
      <div className="mt-1.5">
        <Badge tone={tone}>{value}</Badge>
      </div>
    </div>
  );
}

function VariantsPanel({ variants, conversationId }: { variants: ReplyVariant[]; conversationId?: string }) {
  const main = variants.filter((v) => !v.type.startsWith("followup"));
  const followups = variants.filter((v) => v.type.startsWith("followup"));
  return (
    <Card>
      <CardHeader className="flex flex-wrap items-center justify-between gap-2">
        <CardTitle>Antwortvarianten</CardTitle>
        {conversationId && (
          <div className="flex gap-2">
            <a
              href={`/api/export?type=replies_md&id=${conversationId}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <IconDownload className="h-3.5 w-3.5" /> Markdown
            </a>
            <a
              href={`/api/export?type=conversation_json&id=${conversationId}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <IconDownload className="h-3.5 w-3.5" /> JSON
            </a>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {main.map((v) => (
          <VariantCard key={v.type} variant={v} />
        ))}
        <div className="pt-2">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">Follow-up Sequenz</p>
          <div className="space-y-3">
            {followups.map((v) => (
              <VariantCard key={v.type} variant={v} accent />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function VariantCard({ variant, accent }: { variant: ReplyVariant; accent?: boolean }) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        accent ? "border-electric-500/20 bg-electric-500/[0.04]" : "border-white/10 bg-navy-900/50"
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{variant.title}</p>
          <p className="text-xs text-slate-500">{variant.description}</p>
        </div>
        <CopyButton text={variant.content} />
      </div>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-200">{variant.content}</p>
    </div>
  );
}

function EmptyResult() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
          <IconWand className="h-7 w-7" />
        </span>
        <h3 className="text-lg font-semibold text-white">Bereit, wenn du es bist</h3>
        <p className="mt-1.5 max-w-sm text-sm text-slate-400">
          Füge links eine DM ein und klicke auf „Analysieren“. Du bekommst sofort eine vollständige
          Analyse plus 8 fertige Antwortvarianten.
        </p>
      </CardContent>
    </Card>
  );
}

function LoadingResult() {
  return (
    <Card>
      <CardContent className="space-y-3 py-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-white/5" />
        ))}
      </CardContent>
    </Card>
  );
}
