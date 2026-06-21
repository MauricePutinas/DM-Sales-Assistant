import { PageHeader } from "@/components/app/PageHeader";
import { Card } from "@/components/ui/Card";
import { PLATFORM_EMOJI, PLATFORM_LABELS, PLATFORM_HINTS } from "@/lib/constants";
import { PLATFORM_CONFIG } from "@/lib/dm/platformAdapter";
import { PLATFORMS } from "@/lib/dm/types";

export const dynamic = "force-dynamic";

const EMOJI_LABEL: Record<string, string> = {
  none: "Keine Emojis",
  minimal: "Sehr sparsam",
  moderate: "Moderat",
  high: "Locker viele",
};

export default function PlattformenPage() {
  return (
    <div>
      <PageHeader
        title="Plattform-Anpassung"
        subtitle="Jede Antwort wird automatisch an Stil, Länge und Emoji-Dichte der Plattform angepasst."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORMS.map((p) => {
          const cfg = PLATFORM_CONFIG[p];
          return (
            <Card key={p} className="p-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{PLATFORM_EMOJI[p]}</span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{PLATFORM_LABELS[p]}</h3>
                  <p className="text-xs text-slate-400">{PLATFORM_HINTS[p]}</p>
                </div>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Empf. Länge</dt>
                  <dd className="text-slate-300">~{cfg.maxLength} Zeichen</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Kurzform</dt>
                  <dd className="text-slate-300">{cfg.maxSentencesShort} Sätze</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Emojis</dt>
                  <dd className="text-slate-300">{EMOJI_LABEL[cfg.emoji]}</dd>
                </div>
              </dl>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
