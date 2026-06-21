import Link from "next/link";
import { PageHeader } from "@/components/app/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconArrowRight } from "@/components/icons";

export const dynamic = "force-dynamic";

interface DMType {
  label: string;
  example: string;
  handling: string;
  tone: "cyan" | "amber" | "red" | "green" | "electric" | "violet";
}

const TYPES: DMType[] = [
  { label: "Was kostet das?", example: "Hey, was kostet das eigentlich?", handling: "Wert vor Preis kommunizieren & qualifizieren.", tone: "cyan" },
  { label: "Hast du mehr Infos?", example: "Klingt spannend – hast du mehr Infos dazu?", handling: "Kurzer Überblick + Rückfrage nach dem Ziel.", tone: "cyan" },
  { label: "Ich bin interessiert", example: "Ich bin interessiert, wie geht's weiter?", handling: "Begeisterung aufnehmen, nächste Schritte anbieten.", tone: "green" },
  { label: "Kannst du mir helfen?", example: "Kannst du mir bei X helfen?", handling: "Zusagen, Problem konkretisieren.", tone: "cyan" },
  { label: "Zu teuer", example: "Ehrlich gesagt ist mir das zu teuer.", handling: "Einwand entkräften, Budget verstehen.", tone: "red" },
  { label: "Ich melde mich später", example: "Muss überlegen, melde mich später.", handling: "Tür offen halten, Follow-up vereinbaren.", tone: "amber" },
  { label: "Schick mir ein Angebot", example: "Schick mir mal ein Angebot.", handling: "Eckdaten erfragen für ein treffsicheres Angebot.", tone: "electric" },
  { label: "Kooperation?", example: "Hast du Interesse an einer Kooperation?", handling: "Win-win prüfen, Reichweite & Idee erfragen.", tone: "violet" },
  { label: "Beschwerde / Reklamation", example: "Das hat leider nicht funktioniert!", handling: "Deeskalieren, Verantwortung übernehmen, Lösung anbieten.", tone: "red" },
  { label: "Termin möglich?", example: "Hast du diese Woche einen Termin frei?", handling: "Hürde senken, direkt Slot anbieten.", tone: "green" },
  { label: "Ich brauche das dringend", example: "Ich brauche das wirklich dringend!", handling: "Tempo signalisieren, Deadline & Umfang klären.", tone: "electric" },
  { label: "Kannst du Rabatt geben?", example: "Geht da preislich noch was?", handling: "Statt Rabatt: passendes Paket zum Budget bauen.", tone: "amber" },
];

export default function DmTypenPage() {
  return (
    <div>
      <PageHeader
        title="DM-Typen"
        subtitle="Für jede typische Anfrage die richtige Strategie – mit einem Klick im Analyzer testen."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TYPES.map((t) => (
          <Card key={t.label} className="flex flex-col p-5">
            <Badge tone={t.tone}>{t.label}</Badge>
            <p className="mt-3 rounded-lg border border-white/10 bg-navy-900/60 px-3 py-2 text-sm italic text-slate-300">
              „{t.example}“
            </p>
            <p className="mt-3 flex-1 text-sm text-slate-400">{t.handling}</p>
            <Link
              href={`/analyzer?example=${encodeURIComponent(t.example)}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300"
            >
              Im Analyzer öffnen <IconArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
