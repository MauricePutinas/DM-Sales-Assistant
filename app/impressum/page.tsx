import { LegalShell, LegalSection } from "@/components/marketing/LegalShell";

export const metadata = { title: "Impressum – DM Sales Assistant" };

export default function ImpressumPage() {
  return (
    <LegalShell title="Impressum">
      <p className="text-slate-400">
        Dies ist ein <strong>Platzhalter-Impressum</strong> für das MVP. Bitte trage vor einer
        Veröffentlichung deine echten Angaben gemäß § 5 TMG ein.
      </p>

      <LegalSection heading="Angaben gemäß § 5 TMG">
        <p>
          [Dein Name / Firmenname]
          <br />
          [Straße &amp; Hausnummer]
          <br />
          [PLZ &amp; Ort]
          <br />
          [Land]
        </p>
      </LegalSection>

      <LegalSection heading="Kontakt">
        <p>
          Telefon: [Telefonnummer]
          <br />
          E-Mail: [E-Mail-Adresse]
        </p>
      </LegalSection>

      <LegalSection heading="Umsatzsteuer-ID">
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: [USt-IdNr.]</p>
      </LegalSection>

      <LegalSection heading="Haftungshinweis">
        <p>
          Nutzer sind selbst dafür verantwortlich, die Nutzungsbedingungen und Richtlinien der
          jeweiligen Social-Media-Plattformen einzuhalten. DM Sales Assistant stellt lediglich
          Textvorschläge bereit und versendet keine Nachrichten.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
