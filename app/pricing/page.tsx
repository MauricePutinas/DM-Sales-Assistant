import Link from "next/link";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { Footer } from "@/components/marketing/Footer";
import { PricingCards } from "@/components/marketing/PricingCards";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";

export const metadata = { title: "Preise – DM Sales Assistant" };

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <MarketingNav />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="cyan">Preise</Badge>
          <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
            Wähle deinen <span className="gradient-text">Plan</span>
          </h1>
          <p className="mt-4 text-slate-400">
            Starte kostenlos und upgrade, wenn du mehr Antworten brauchst. Lifetime-Option verfügbar.
            Jederzeit kündbar.
          </p>
        </div>
        <div className="mt-12">
          <PricingCards />
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Fragen zur Abrechnung</h2>
          <div className="space-y-3">
            <FaqItem
              q="Wie funktioniert die Bezahlung?"
              a="Die Abwicklung läuft über Lemon Squeezy (Merchant of Record). Im aktuellen MVP sind die Checkout-Links als Platzhalter hinterlegt – die komplette Struktur (Webhooks, Lizenzschlüssel, Abo-Status) ist bereits vorbereitet."
            />
            <FaqItem
              q="Was ist die Lite-Lifetime-Option?"
              a="Lite ist ein einmaliger Kauf (19 €) inkl. DM Template Pack – ideal zum Einstieg ohne Abo. Pro, Business und Agency sind monatliche Pläne mit höheren Limits."
            />
            <FaqItem
              q="Was passiert, wenn ich mein Antwort-Limit erreiche?"
              a="Du wirst informiert und kannst upgraden. Business & Agency bieten unbegrenzte Antworten. Limits setzen sich monatlich automatisch zurück."
            />
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link href="/dashboard" className={buttonStyles("primary", "lg")}>
            Kostenlos starten
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="card group p-5 [&_svg]:open:rotate-45">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
        {q}
        <svg className="h-5 w-5 shrink-0 text-cyan-400 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{a}</p>
    </details>
  );
}
