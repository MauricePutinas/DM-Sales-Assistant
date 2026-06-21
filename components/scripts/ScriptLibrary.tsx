"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select, FieldGroup } from "@/components/ui/Field";
import { Badge } from "@/components/ui/Badge";
import { CopyButton } from "@/components/CopyButton";
import { SCRIPT_CATEGORY_LABELS, TONALITY_LABELS, FORMALITY_LABELS } from "@/lib/constants";
import type { Formality, Tonality } from "@/lib/dm/types";

export interface ScriptRow {
  id: string;
  category: string;
  title: string;
  platform: string;
  tonality: string;
  formality: string;
  content: string;
  isSystem: boolean;
}

const CATEGORY_KEYS = Object.keys(SCRIPT_CATEGORY_LABELS);

export function ScriptLibrary({ initial }: { initial: ScriptRow[] }) {
  const router = useRouter();
  const [category, setCategory] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [creating, setCreating] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [draft, setDraft] = React.useState({
    category: "first_reply",
    title: "",
    tonality: "freundlich",
    formality: "du",
    content: "",
  });

  const filtered = initial.filter((s) => {
    if (category !== "all" && s.category !== category) return false;
    if (query && !`${s.title} ${s.content}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  async function create() {
    if (!draft.title.trim() || !draft.content.trim()) return;
    setSaving(true);
    await fetch("/api/scripts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...draft, platform: "all" }),
    });
    setSaving(false);
    setCreating(false);
    setDraft({ category: "first_reply", title: "", tonality: "freundlich", formality: "du", content: "" });
    router.refresh();
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Skripte durchsuchen …"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="sm:max-w-xs"
        />
        <Button onClick={() => setCreating(true)}>+ Eigenes Skript</Button>
      </div>

      <div className="mb-5 flex flex-wrap gap-1.5">
        <FilterPill active={category === "all"} onClick={() => setCategory("all")} label="Alle" count={initial.length} />
        {CATEGORY_KEYS.map((c) => {
          const count = initial.filter((s) => s.category === c).length;
          if (count === 0) return null;
          return (
            <FilterPill
              key={c}
              active={category === c}
              onClick={() => setCategory(c)}
              label={SCRIPT_CATEGORY_LABELS[c]}
              count={count}
            />
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.length === 0 ? (
          <p className="col-span-full py-10 text-center text-sm text-slate-500">Keine Skripte gefunden.</p>
        ) : (
          filtered.map((s) => (
            <div key={s.id} className="card card-hover flex flex-col p-5">
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-white">{s.title}</h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <Badge tone="cyan">{SCRIPT_CATEGORY_LABELS[s.category] ?? s.category}</Badge>
                    <Badge tone="slate">{TONALITY_LABELS[s.tonality as Tonality] ?? s.tonality}</Badge>
                    <Badge tone="slate">{FORMALITY_LABELS[s.formality as Formality] ?? s.formality}</Badge>
                    {!s.isSystem && <Badge tone="violet">Eigenes</Badge>}
                  </div>
                </div>
              </div>
              <p className="mb-3 flex-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">{s.content}</p>
              <div className="flex justify-end">
                <CopyButton text={s.content} />
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Eigenes Skript erstellen"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreating(false)}>
              Abbrechen
            </Button>
            <Button onClick={create} disabled={saving}>
              {saving ? "Speichern …" : "Speichern"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <FieldGroup label="Titel">
            <Input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="z.B. Erstantwort für Preisanfragen" />
          </FieldGroup>
          <div className="grid grid-cols-3 gap-3">
            <FieldGroup label="Kategorie">
              <Select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                {CATEGORY_KEYS.map((c) => (
                  <option key={c} value={c}>
                    {SCRIPT_CATEGORY_LABELS[c]}
                  </option>
                ))}
              </Select>
            </FieldGroup>
            <FieldGroup label="Tonalität">
              <Select value={draft.tonality} onChange={(e) => setDraft({ ...draft, tonality: e.target.value })}>
                {Object.entries(TONALITY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </Select>
            </FieldGroup>
            <FieldGroup label="Anrede">
              <Select value={draft.formality} onChange={(e) => setDraft({ ...draft, formality: e.target.value })}>
                <option value="du">Du</option>
                <option value="sie">Sie</option>
              </Select>
            </FieldGroup>
          </div>
          <FieldGroup label="Inhalt" hint="Platzhalter wie {Name} kannst du frei verwenden.">
            <Textarea rows={5} value={draft.content} onChange={(e) => setDraft({ ...draft, content: e.target.value })} />
          </FieldGroup>
        </div>
      </Modal>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
        active
          ? "bg-cyan-500/20 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.3)]"
          : "bg-white/5 text-slate-400 hover:text-white"
      }`}
    >
      {label} <span className="ml-1 opacity-60">{count}</span>
    </button>
  );
}
