"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select, FieldGroup } from "@/components/ui/Field";
import { Badge } from "@/components/ui/Badge";
import { IconStore } from "@/components/icons";
import { TONALITY_LABELS, NICHE_PRESETS } from "@/lib/constants";

export interface ProfileItem {
  id: string;
  name: string;
  offer: string;
  audience: string | null;
  priceRange: string | null;
  bookingLink: string | null;
  website: string | null;
  preferredCta: string | null;
  tonality: string;
  formality: string;
  niche: string | null;
  noGoWords: string[];
  commonReplies: string[];
  isDefault: boolean;
}

interface Draft {
  id: string;
  name: string;
  offer: string;
  audience: string;
  priceRange: string;
  bookingLink: string;
  website: string;
  preferredCta: string;
  tonality: string;
  formality: string;
  niche: string;
  noGoWords: string;
  commonReplies: string;
  isDefault: boolean;
}

function toDraft(p?: ProfileItem): Draft {
  return {
    id: p?.id ?? "",
    name: p?.name ?? "",
    offer: p?.offer ?? "",
    audience: p?.audience ?? "",
    priceRange: p?.priceRange ?? "",
    bookingLink: p?.bookingLink ?? "",
    website: p?.website ?? "",
    preferredCta: p?.preferredCta ?? "",
    tonality: p?.tonality ?? "freundlich",
    formality: p?.formality ?? "du",
    niche: p?.niche ?? "",
    noGoWords: p?.noGoWords?.join(", ") ?? "",
    commonReplies: p?.commonReplies?.join("\n") ?? "",
    isDefault: p?.isDefault ?? false,
  };
}

export function ProfileManager({ initial }: { initial: ProfileItem[] }) {
  const router = useRouter();
  const [draft, setDraft] = React.useState<Draft | null>(null);
  const [isNew, setIsNew] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function save() {
    if (!draft) return;
    if (!draft.name.trim() || !draft.offer.trim()) {
      setError("Name und Angebot sind Pflichtfelder.");
      return;
    }
    setSaving(true);
    setError(null);
    const payload = {
      name: draft.name,
      offer: draft.offer,
      audience: draft.audience || undefined,
      priceRange: draft.priceRange || undefined,
      bookingLink: draft.bookingLink || undefined,
      website: draft.website || undefined,
      preferredCta: draft.preferredCta || undefined,
      tonality: draft.tonality,
      formality: draft.formality,
      niche: draft.niche || undefined,
      noGoWords: draft.noGoWords
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      commonReplies: draft.commonReplies
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      isDefault: draft.isDefault,
    };
    const res = await fetch(isNew ? "/api/profiles" : `/api/profiles/${draft.id}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok) {
      const d = await res.json();
      setError(d.error ?? "Speichern fehlgeschlagen.");
      return;
    }
    setDraft(null);
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Profil wirklich löschen?")) return;
    await fetch(`/api/profiles/${id}`, { method: "DELETE" });
    router.refresh();
  }

  async function makeDefault(id: string) {
    await fetch(`/api/profiles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDefault: true }),
    });
    router.refresh();
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button
          onClick={() => {
            setDraft(toDraft());
            setIsNew(true);
            setError(null);
          }}
        >
          + Neues Profil
        </Button>
      </div>

      {initial.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16 text-center">
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
            <IconStore className="h-7 w-7" />
          </span>
          <h3 className="text-lg font-semibold text-white">Noch kein Angebotsprofil</h3>
          <p className="mt-1.5 max-w-sm text-sm text-slate-400">
            Lege ein Profil an, damit deine Antworten automatisch dein Angebot, deinen Preis und
            deinen Ton verwenden.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {initial.map((p) => (
            <div key={p.id} className="card p-5">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    {p.isDefault && <Badge tone="cyan">Standard</Badge>}
                  </div>
                  <p className="mt-0.5 text-sm text-slate-400">{p.offer}</p>
                </div>
              </div>
              <dl className="space-y-1.5 text-sm">
                {p.niche && <Row label="Nische" value={p.niche} />}
                {p.priceRange && <Row label="Preis" value={p.priceRange} />}
                {p.audience && <Row label="Zielgruppe" value={p.audience} />}
                <Row label="Ton" value={`${TONALITY_LABELS[p.tonality as keyof typeof TONALITY_LABELS] ?? p.tonality} · ${p.formality === "sie" ? "Sie" : "Du"}`} />
                {p.bookingLink && <Row label="Buchung" value={p.bookingLink} />}
              </dl>
              {p.noGoWords.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.noGoWords.map((w) => (
                    <span key={w} className="rounded-md bg-accent-red/10 px-2 py-0.5 text-[11px] text-accent-red">
                      ⛔ {w}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-4 flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setDraft(toDraft(p));
                    setIsNew(false);
                    setError(null);
                  }}
                >
                  Bearbeiten
                </Button>
                {!p.isDefault && (
                  <Button size="sm" variant="ghost" onClick={() => makeDefault(p.id)}>
                    Als Standard
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="ml-auto text-accent-red" onClick={() => remove(p.id)}>
                  Löschen
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!draft}
        onClose={() => setDraft(null)}
        title={isNew ? "Neues Angebotsprofil" : "Profil bearbeiten"}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDraft(null)}>
              Abbrechen
            </Button>
            <Button onClick={save} disabled={saving}>
              {saving ? "Speichern …" : "Speichern"}
            </Button>
          </>
        }
      >
        {draft && (
          <div className="space-y-4">
            {error && (
              <p className="rounded-lg border border-accent-red/30 bg-accent-red/10 px-3 py-2 text-sm text-accent-red">
                {error}
              </p>
            )}
            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Firmen-/Creator-Name">
                <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </FieldGroup>
              <FieldGroup label="Branche / Nische">
                <Input
                  list="niche-list-profile"
                  value={draft.niche}
                  onChange={(e) => setDraft({ ...draft, niche: e.target.value })}
                />
                <datalist id="niche-list-profile">
                  {NICHE_PRESETS.map((n) => (
                    <option key={n} value={n} />
                  ))}
                </datalist>
              </FieldGroup>
            </div>
            <FieldGroup label="Angebot / Dienstleistung">
              <Input value={draft.offer} onChange={(e) => setDraft({ ...draft, offer: e.target.value })} />
            </FieldGroup>
            <FieldGroup label="Zielgruppe">
              <Input value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value })} />
            </FieldGroup>
            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Preisrange">
                <Input value={draft.priceRange} onChange={(e) => setDraft({ ...draft, priceRange: e.target.value })} placeholder="z.B. ab 990 €" />
              </FieldGroup>
              <FieldGroup label="Buchungslink">
                <Input value={draft.bookingLink} onChange={(e) => setDraft({ ...draft, bookingLink: e.target.value })} placeholder="https://…" />
              </FieldGroup>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="Website">
                <Input value={draft.website} onChange={(e) => setDraft({ ...draft, website: e.target.value })} placeholder="https://…" />
              </FieldGroup>
              <FieldGroup label="Bevorzugter CTA">
                <Input value={draft.preferredCta} onChange={(e) => setDraft({ ...draft, preferredCta: e.target.value })} />
              </FieldGroup>
            </div>
            <div className="grid grid-cols-2 gap-3">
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
            <FieldGroup label="No-Go-Wörter" hint="Kommagetrennt – diese Wörter werden vermieden.">
              <Input value={draft.noGoWords} onChange={(e) => setDraft({ ...draft, noGoWords: e.target.value })} placeholder="billig, Spam, garantiert" />
            </FieldGroup>
            <FieldGroup label="Häufige Antworten" hint="Eine pro Zeile.">
              <Textarea rows={3} value={draft.commonReplies} onChange={(e) => setDraft({ ...draft, commonReplies: e.target.value })} />
            </FieldGroup>
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={draft.isDefault}
                onChange={(e) => setDraft({ ...draft, isDefault: e.target.checked })}
                className="h-4 w-4 accent-cyan-500"
              />
              <span className="text-sm text-slate-300">Als Standardprofil verwenden</span>
            </label>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-24 shrink-0 text-slate-500">{label}</dt>
      <dd className="truncate text-slate-300">{value}</dd>
    </div>
  );
}
