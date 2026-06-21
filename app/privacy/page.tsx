import { LegalShell, LegalSection } from "@/components/marketing/LegalShell";

export const metadata = { title: "Datenschutz – DM Sales Assistant" };

export default function PrivacyPage() {
  return (
    <LegalShell title="Datenschutzerklärung">
      <p className="text-slate-400">
        Diese Datenschutzerklärung ist ein <strong>Platzhalter</strong> für das MVP und ersetzt
        keine Rechtsberatung. Bitte passe sie vor einem produktiven Einsatz an deine konkrete
        Situation an.
      </p>

      <LegalSection heading="1. Verantwortlicher">
        <p>
          Verantwortlich für die Datenverarbeitung ist der Betreiber dieser Anwendung
          (siehe Impressum).
        </p>
      </LegalSection>

      <LegalSection heading="2. Lokale Datenverarbeitung">
        <p>
          Im MVP werden alle Daten (Angebotsprofile, Leads, generierte Antworten, Follow-ups)
          ausschließlich lokal in einer SQLite-Datenbank gespeichert. Es findet keine Übertragung
          an Dritte statt, solange kein externer KI-Provider aktiviert wird.
        </p>
      </LegalSection>

      <LegalSection heading="3. Keine Social-Media-Anbindung">
        <p>
          Die App loggt sich nicht in Social-Media-Konten ein, betreibt kein Scraping und versendet
          keine Nachrichten automatisch. Nachrichteninhalte werden manuell eingefügt und Antworten
          manuell kopiert.
        </p>
      </LegalSection>

      <LegalSection heading="4. Externe KI-Provider (optional)">
        <p>
          Wird optional ein externer KI-Provider (z. B. OpenAI, Anthropic, DeepSeek) aktiviert,
          werden die eingegebenen Nachrichten zur Verarbeitung an den jeweiligen Anbieter
          übermittelt. In diesem Fall gelten zusätzlich die Datenschutzbestimmungen des Anbieters.
        </p>
      </LegalSection>

      <LegalSection heading="5. Zahlungsabwicklung">
        <p>
          Für die Monetarisierung ist Lemon Squeezy vorgesehen. Bei einer aktiven Bezahlung werden
          die dafür notwendigen Daten durch Lemon Squeezy als Merchant of Record verarbeitet.
        </p>
      </LegalSection>

      <LegalSection heading="6. Deine Rechte">
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
          deiner Daten. Da die Daten lokal liegen, kannst du sie jederzeit selbst exportieren oder
          löschen.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
