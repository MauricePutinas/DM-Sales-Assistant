import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              DM Sales Assistant hilft Creatorn, Coaches & Selbstständigen, aus Social-Media-DMs
              zahlende Kunden zu machen – mit überzeugenden Antworten in Sekunden.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterCol title="Produkt">
              <FooterLink href="/#features">Features</FooterLink>
              <FooterLink href="/pricing">Preise</FooterLink>
              <FooterLink href="/dashboard">Dashboard</FooterLink>
            </FooterCol>
            <FooterCol title="App">
              <FooterLink href="/analyzer">DM Analyzer</FooterLink>
              <FooterLink href="/leads">Lead Pipeline</FooterLink>
              <FooterLink href="/scripts">Script Library</FooterLink>
            </FooterCol>
            <FooterCol title="Rechtliches">
              <FooterLink href="/privacy">Datenschutz</FooterLink>
              <FooterLink href="/impressum">Impressum</FooterLink>
            </FooterCol>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} DM Sales Assistant. Alle Rechte vorbehalten.</p>
          <p>Du bist selbst für die Einhaltung der Plattform-Regeln verantwortlich.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-300">{title}</h4>
      <ul className="space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-slate-400 transition hover:text-cyan-300">
        {children}
      </Link>
    </li>
  );
}
