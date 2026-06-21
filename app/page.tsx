import Link from "next/link";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { Footer } from "@/components/marketing/Footer";
import { PricingCards } from "@/components/marketing/PricingCards";
import { buttonStyles } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  IconArrowRight,
  IconBolt,
  IconCheck,
  IconLayers,
  IconMessage,
  IconTarget,
  IconUsers,
  IconClock,
  IconDownload,
} from "@/components/icons";
import { PLATFORM_EMOJI, PLATFORM_LABELS, PLATFORM_HINTS } from "@/lib/constants";
import { PLATFORMS } from "@/lib/dm/types";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <MarketingNav />
      <Hero />
      <TrustBar />
      <Problem />
      <BeforeAfter />
      <Features />
      <Platforms />
      <PricingSection />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6">
        <div className="mx-auto mb-6 inline-flex">
          <Badge tone="cyan">
            <IconBolt className="h-3.5 w-3.5" /> Antworten in Sekunden – ganz ohne KI-API nötig
          </Badge>
        </div>
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
          Verwandle <span className="gradient-text">DMs in Kunden</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          Erstelle aus jeder eingehenden Nachricht sofort überzeugende Antworten – für Instagram,
          LinkedIn, TikTok, Snapchat, X & WhatsApp. Mehr Leads abschließen, schneller antworten,
          nie wieder einen Interessenten verlieren.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/dashboard" className={buttonStyles("primary", "lg")}>
            Kostenlos starten <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/analyzer" className={buttonStyles("secondary", "lg")}>
            <IconMessage className="h-4 w-4" /> DM Analyzer testen
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Keine Kreditkarte nötig · Läuft lokal · Deine Daten bleiben bei dir
        </p>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4">
          <Stat value="8" label="Antwort-Varianten pro DM" />
          <Stat value="6+" label="Plattformen unterstützt" />
          <Stat value="0–100" label="Lead Score je Anfrage" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="card px-4 py-5 text-center">
      <div className="text-2xl font-extrabold text-cyan-400">{value}</div>
      <div className="mt-1 text-xs text-slate-400">{label}</div>
    </div>
  );
}

function TrustBar() {
  const groups = [
    "Creator",
    "Coaches",
    "Webdesigner",
    "KI-Automatisierer",
    "Beauty Studios",
    "Handwerker",
    "Agenturen",
  ];
  return (
    <section className="border-y border-white/10 bg-navy-900/40 py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-4 text-center text-xs uppercase tracking-widest text-slate-500">
          Gebaut für alle, die über DMs verkaufen
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-slate-400">
          {groups.map((g) => (
            <span key={g}>{g}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const points = [
    {
      icon: <IconClock className="h-5 w-5" />,
      title: "Zu langsam geantwortet",
      text: "Leads werden kalt, wenn du nicht innerhalb von Minuten reagierst. Die meisten kaufen dort, wo sie zuerst eine gute Antwort bekommen.",
    },
    {
      icon: <IconMessage className="h-5 w-5" />,
      title: "Schwache Antworten",
      text: "„Ja, kostet 500€“ verkauft nicht. Ohne klare Struktur, Mehrwert und CTA verpufft das Interesse sofort.",
    },
    {
      icon: <IconUsers className="h-5 w-5" />,
      title: "Kein Follow-up",
      text: "80 % der Abschlüsse passieren nach mehreren Kontakten – aber kaum jemand fasst systematisch nach.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Jeden Tag gehen dir <span className="text-accent-red">Kunden verloren</span>
        </h2>
        <p className="mt-4 text-slate-400">
          Nicht weil dein Angebot schlecht ist – sondern weil Antworten zu spät, zu kurz oder zu
          unüberzeugend sind. Genau das löst DM Sales Assistant.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="card card-hover p-6">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-red/15 text-accent-red">
              {p.icon}
            </div>
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BeforeAfter() {
  return (
    <section id="demo" className="border-y border-white/10 bg-navy-900/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="electric">Vorher / Nachher</Badge>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Aus „Was kostet das?“ wird ein Termin
          </h2>
          <p className="mt-4 text-slate-400">
            Dieselbe Anfrage – zwei Welten. Links die typische schwache Antwort, rechts die Version,
            die DM Sales Assistant in Sekunden erstellt.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="card border-accent-red/20 p-6">
            <div className="mb-4 flex items-center gap-2">
              <Badge tone="red">❌ Vorher</Badge>
              <span className="text-xs text-slate-500">durchschnittliche Conversion</span>
            </div>
            <ChatBubble side="in" text="Hey, was kostet euer KI-Setup denn so?" />
            <ChatBubble side="out" tone="weak" text="Kommt drauf an. So ab 1000€." />
            <ChatBubble side="in" text="Ok danke, ich meld mich." />
            <p className="mt-4 text-sm text-accent-red/80">→ Lead verloren. Kein Termin, kein Follow-up.</p>
          </div>

          <div className="card border-cyan-500/30 p-6 shadow-glow-cyan">
            <div className="mb-4 flex items-center gap-2">
              <Badge tone="cyan">✅ Mit DM Sales Assistant</Badge>
              <span className="text-xs text-slate-500">Lead Score: 72/100</span>
            </div>
            <ChatBubble side="in" text="Hey, was kostet euer KI-Setup denn so?" />
            <ChatBubble
              side="out"
              tone="strong"
              text="Klar, sag ich dir gern! Unser KI-Setup startet bei 990€ + 290€/Monat. Damit ich dir den exakten Preis nenne: Was möchtest du automatisieren? Wenn's passt, buchen wir direkt ein kurzes Gespräch 🚀"
            />
            <p className="mt-4 text-sm text-cyan-300">
              → Qualifiziert, Wert erklärt, CTA gesetzt. Termin gebucht.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({
  side,
  text,
  tone,
}: {
  side: "in" | "out";
  text: string;
  tone?: "weak" | "strong";
}) {
  const isOut = side === "out";
  return (
    <div className={`mb-2.5 flex ${isOut ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isOut
            ? tone === "strong"
              ? "bg-gradient-to-br from-cyan-500/90 to-electric-600/90 text-white"
              : "bg-white/10 text-slate-300"
            : "bg-navy-700/80 text-slate-200"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

function Features() {
  const features = [
    {
      icon: <IconTarget className="h-5 w-5" />,
      title: "DM Analyzer",
      text: "Erkennt automatisch Anfrage-Typ, Stimmung, Kaufinteresse, Dringlichkeit, Einwände und fehlende Infos – plus Lead Score von 0–100.",
    },
    {
      icon: <IconLayers className="h-5 w-5" />,
      title: "8 Antwort-Varianten",
      text: "Kurz, ausführlich, Verkauf, Beratung, Qualifizierung und Follow-ups nach 1, 3 & 7 Tagen – auf Knopfdruck.",
    },
    {
      icon: <IconMessage className="h-5 w-5" />,
      title: "Plattform-Anpassung",
      text: "Jede Antwort passt sich Stil & Länge der Plattform an – locker für Insta, professionell für LinkedIn, kurz für Snap.",
    },
    {
      icon: <IconUsers className="h-5 w-5" />,
      title: "Lead Pipeline",
      text: "Speichere DMs als Leads, verfolge Status, Notizen, nächste Aktion und Follow-up-Datum an einem Ort.",
    },
    {
      icon: <IconClock className="h-5 w-5" />,
      title: "Follow-up Center",
      text: "Sieh fällige Follow-ups auf einen Blick und generiere nicht-aufdringliche Nachfass-Nachrichten.",
    },
    {
      icon: <IconDownload className="h-5 w-5" />,
      title: "Export & Scripts",
      text: "Leads als CSV, Antworten als Markdown, Gespräche als JSON. Plus eine Sales Script Library für jede Situation.",
    },
  ];
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <Badge tone="cyan">Features</Badge>
        <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          Alles, um aus DMs Umsatz zu machen
        </h2>
        <p className="mt-4 text-slate-400">
          Ein durchdachtes Sales-Dashboard – schnell bedienbar, dunkel & fokussiert auf das, was
          zählt: antworten und abschließen.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="card card-hover p-6">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              {f.icon}
            </div>
            <h3 className="text-lg font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Platforms() {
  return (
    <section className="border-y border-white/10 bg-navy-900/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="electric">Plattform-Anpassung</Badge>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Eine Anfrage, der richtige Ton überall
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PLATFORMS.filter((p) => p !== "facebook").map((p) => (
            <div key={p} className="card card-hover p-5 text-center">
              <div className="text-3xl">{PLATFORM_EMOJI[p]}</div>
              <div className="mt-2 text-sm font-semibold text-white">{PLATFORM_LABELS[p]}</div>
              <div className="mt-1 text-[11px] leading-snug text-slate-400">{PLATFORM_HINTS[p]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <Badge tone="cyan">Preise</Badge>
        <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Fair & transparent</h2>
        <p className="mt-4 text-slate-400">
          Starte kostenlos. Upgrade, wenn du mehr Antworten brauchst. Jederzeit kündbar.
        </p>
      </div>
      <div className="mt-12">
        <PricingCards />
      </div>
    </section>
  );
}

function Faq() {
  const faqs = [
    {
      q: "Brauche ich eine KI-API oder Programmierkenntnisse?",
      a: "Nein. DM Sales Assistant funktioniert komplett ohne externe KI-API – mit intelligenter, regelbasierter Logik. Optional kannst du später einen echten KI-Provider (OpenAI, Claude, DeepSeek) aktivieren.",
    },
    {
      q: "Werden Nachrichten automatisch verschickt?",
      a: "Nein. Aus Sicherheitsgründen und zum Schutz deiner Accounts fügst du Nachrichten manuell ein und kopierst die Antworten. Kein Login bei Social Media, kein Scraping, keine Automatisierung des Versands.",
    },
    {
      q: "Für welche Plattformen funktioniert das?",
      a: "Instagram, LinkedIn, TikTok, Snapchat, X/Twitter sowie WhatsApp und Facebook. Jede Antwort wird an den Stil der jeweiligen Plattform angepasst.",
    },
    {
      q: "Bleiben meine Daten privat?",
      a: "Ja. Im MVP läuft alles lokal in einer SQLite-Datenbank auf deinem Rechner. Es werden keine Daten an Dritte gesendet.",
    },
    {
      q: "Kann ich meine Leads exportieren?",
      a: "Klar – Leads als CSV, Antworten als Markdown und komplette Gespräche als JSON. Du behältst die volle Kontrolle.",
    },
  ];
  return (
    <section id="faq" className="border-t border-white/10 bg-navy-900/30 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <Badge tone="slate">FAQ</Badge>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Häufige Fragen</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-5 [&_svg]:open:rotate-45">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-white">
                {f.q}
                <svg
                  className="h-5 w-5 shrink-0 text-cyan-400 transition-transform"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-navy-800 to-navy-900 p-10 text-center sm:p-16">
        <div className="absolute left-1/2 top-0 h-48 w-[30rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Beantworte deine nächste DM wie ein Profi
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            In unter einer Minute zur perfekten Antwort. Starte jetzt kostenlos – keine Kreditkarte
            nötig.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/dashboard" className={buttonStyles("primary", "lg")}>
              Jetzt loslegen <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className={buttonStyles("secondary", "lg")}>
              Preise ansehen
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <IconCheck className="h-4 w-4 text-cyan-400" /> Läuft lokal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconCheck className="h-4 w-4 text-cyan-400" /> Kein Scraping
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconCheck className="h-4 w-4 text-cyan-400" /> DSGVO-freundlich
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
