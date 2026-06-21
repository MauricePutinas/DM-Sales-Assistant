<div align="center">

# 💬 DM Sales Assistant

### Verwandle Social-Media-DMs in zahlende Kunden – überzeugende Antworten in Sekunden.

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-lokal-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22d3ee.svg)](LICENSE)

Ein lokal lauffähiges **SaaS-MVP** für Creator, Coaches, Selbstständige, Webdesigner, KI-Automatisierer, lokale Firmen & Agenturen.
**Läuft komplett ohne externe KI-API** – echte KI-Provider sind optional vorbereitet.

<br/>

<img src="docs/screenshots/demo.gif" alt="DM Sales Assistant – Live-Demo: vom eingehenden DM zur fertigen Antwort" width="840" />

_Vom eingehenden DM zur fertigen Antwort – in Sekunden._

</div>

---

## 📑 Inhaltsverzeichnis

- [Das Problem](#-das-problem)
- [Die Lösung](#-die-lösung)
- [Screenshots](#-screenshots)
- [Features im Detail](#-features-im-detail)
- [Unterstützte Plattformen](#-unterstützte-plattformen)
- [Tech-Stack](#-tech-stack)
- [Schnellstart](#-schnellstart)
- [Skripte](#️-skripte)
- [Projektstruktur](#-projektstruktur)
- [Generator-Logik](#-generator-logik)
- [Echte KI aktivieren](#-echte-ki-aktivieren-optional)
- [Lemon Squeezy / Monetarisierung](#-lemon-squeezy--monetarisierung)
- [Sicherheit & Grenzen](#-sicherheit--grenzen)
- [Deployment](#-deployment)
- [Roadmap](#️-roadmap)
- [Lizenz](#-lizenz)

---

## 🎯 Das Problem

Jeden Tag gehen Leads in Social-Media-DMs verloren – **nicht** wegen schlechter Angebote, sondern weil Antworten:

- ⏱️ **zu spät** kommen (Leads kaufen dort, wo zuerst eine gute Antwort kommt),
- 💬 **zu schwach** sind („Ja, kostet 500 €" verkauft nicht),
- 🔁 **kein Follow-up** haben (80 % der Abschlüsse passieren nach mehreren Kontakten).

## 💡 Die Lösung

Nachricht einfügen → **Analyse + Lead Score** → **8 fertige Antwortvarianten** → kopieren, senden, Lead in der Pipeline tracken und systematisch nachfassen.

> **Beispiel:** Aus „Was kostet das?" wird in Sekunden eine qualifizierte, wertorientierte Antwort mit klarem Call-to-Action – und ein gebuchter Termin statt eines verlorenen Leads.

---

## 📸 Screenshots

### Landingpage
![Landingpage](docs/screenshots/01-landing.png)

### Dashboard – dein Vertriebs-Cockpit
![Dashboard](docs/screenshots/02-dashboard.png)

### DM Analyzer – Analyse, Lead Score & 8 Antwortvarianten
![DM Analyzer](docs/screenshots/03-analyzer.png)

<table>
  <tr>
    <td width="50%"><b>Lead Pipeline</b><br/><img src="docs/screenshots/04-leads.png" alt="Lead Pipeline" /></td>
    <td width="50%"><b>Follow-up Center</b><br/><img src="docs/screenshots/05-followups.png" alt="Follow-up Center" /></td>
  </tr>
  <tr>
    <td width="50%"><b>Sales Script Library</b><br/><img src="docs/screenshots/06-scripts.png" alt="Sales Script Library" /></td>
    <td width="50%" valign="top"><b>Plus:</b> Angebotsprofile, DM-Typen-Bibliothek, Plattform-Guide, Adminbereich, Export (CSV/MD/JSON) &amp; vorbereitete Lemon-Squeezy-Pläne.</td>
  </tr>
</table>

---

## 🚀 Features im Detail

### 🔍 DM Analyzer
Erkennt aus jeder Nachricht automatisch:
- **Anfrage-Typ** (Preis, Info, Interesse, Einwand, Reklamation, Termin, Kooperation, dringend, Rabatt …)
- **Stimmung** (positiv / neutral / negativ)
- **Kaufinteresse** & **Dringlichkeit** (hoch / mittel / niedrig)
- **Einwand** & **fehlende Infos** (was du noch erfragen solltest)
- **Lead Score 0–100** inkl. nachvollziehbarer Faktoren

### ✍️ Antwortgenerator (8 Varianten pro DM)
Kurze Antwort · Ausführliche Antwort · Direkte Verkaufsantwort · Sanfte Beratungsantwort · Qualifizierungsfrage · Follow-up nach **1 Tag** · nach **3 Tagen** · nach **7 Tagen**.

### 📱 Plattform-Anpassung
Jede Antwort wird automatisch an Stil, Länge und Emoji-Dichte der jeweiligen Plattform angepasst – locker für Instagram, professionell für LinkedIn, ultrakurz für Snapchat, pointiert für X.

### 👥 Lead Pipeline
DMs als Leads speichern und verwalten: **Status** (neu, beantwortet, Follow-up fällig, Termin vereinbart, gewonnen, verloren), Lead Score, Notizen, nächste Aktion, Follow-up-Datum. Inline-Statuswechsel & Filter.

### ⏰ Follow-up Center
Alle fälligen Follow-ups auf einen Blick, Generator für nicht-aufdringliche Nachfass-Nachrichten (Ton wählbar: Tag 1 / 3 / 7), Status ändern, kopieren, exportieren.

### 📚 Sales Script Library
Bewährte Vorlagen für jede Situation (Erstantwort, Preis erklären, Angebot schicken, Termin vorschlagen, Einwände „zu teuer / keine Zeit / ich überlege noch", nachfassen, Abschlussfrage, höfliche Absage) – plus eigene Skripte ergänzbar.

### 🏪 Angebotsprofile
Firmen-/Creator-Name, Angebot, Zielgruppe, Preisrange, Buchungslink, Website, bevorzugter CTA, Tonalität, Du/Sie, **No-Go-Wörter** & häufige Antworten – einmal hinterlegen, automatisch in jeder Antwort verwendet.

### 📊 Dashboard
Offene & beantwortete Leads, fällige Follow-ups, Conversion-Übersicht, Schnell-Antwort-Generator und Abo-Status auf einen Blick.

### 📤 Export
Leads als **CSV**, Antworten als **Markdown**, komplette Gespräche als **JSON**, Follow-ups als CSV. Copy-Buttons überall.

### 🛠️ Adminbereich
Nutzerliste, Statistiken, Plan manuell setzen, Demo-Daten verwalten, Usage zurücksetzen, Systemstatus.

### 💳 Monetarisierung (vorbereitet)
Vier Pläne (Lite / Pro / Business / Agency), Pricing-Cards, Checkout-Platzhalter, Subscription-Status, **Usage-Limits**, Lizenzschlüssel und ein signaturgeprüfter **Lemon-Squeezy-Webhook**.

---

## 🌐 Unterstützte Plattformen

| Plattform | Stil |
| --- | --- |
| 📸 Instagram | locker, kurz, sympathisch |
| 💼 LinkedIn | professionell, klar, Business-Kontext |
| 🎵 TikTok | kurz, direkt, casual |
| 👻 Snapchat | extrem kurz, leicht, jung |
| 🐦 X / Twitter | präzise, pointiert |
| 💬 WhatsApp | freundlich, verbindlich, menschlich |
| 👍 Facebook | freundlich, verbindlich, menschlich |

---

## 🧱 Tech-Stack

- **[Next.js 15](https://nextjs.org/)** (App Router) + **TypeScript**
- **[Tailwind CSS](https://tailwindcss.com/)** – eigenes Premium-Dark-UI (Dark Navy · Cyan · Electric Blue)
- **[Prisma ORM](https://www.prisma.io/)** + **SQLite** (lokal)
- **[Zod](https://zod.dev/)** für strikte Input-Validierung
- API Routes (Node Runtime), 11 Datenbankmodelle

---

## ⚡ Schnellstart

> Voraussetzung: **Node.js ≥ 18** (getestet mit Node 22/25) und npm.

```bash
# 1. Repository klonen
git clone https://github.com/MauricePutinas/DM-Sales-Assistant.git
cd DM-Sales-Assistant

# 2. Abhängigkeiten installieren
npm install

# 3. Umgebungsvariablen anlegen
cp .env.example .env          # Windows (PowerShell): Copy-Item .env.example .env

# 4. Datenbank + Demo-Daten (generate + push + seed)
npm run setup

# 5. App starten
npm run dev                   # http://localhost:3000
```

Login führt direkt ins Dashboard (Demo-Nutzer mit Admin-Rolle – im MVP **keine** echte Authentifizierung).

Die Demo-Daten enthalten: **5 Angebotsprofile, 20 Beispiel-DMs, 50 Antworten, 10 Follow-ups, 12 Sales-Skripte**.

---

## 🗂️ Skripte

| Befehl | Beschreibung |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build (führt zuerst `prisma generate` aus) |
| `npm run start` | Produktionsserver |
| `npm run typecheck` | TypeScript-Prüfung ohne Build |
| `npm run setup` | Prisma generate + db push + seed |
| `npm run db:seed` | Demo-Daten einspielen |
| `npm run db:reset` | Datenbank zurücksetzen + neu seeden |

---

## 📁 Projektstruktur

```
app/
  page.tsx                  # Landingpage (Hero, Demo, Features, Pricing, FAQ)
  pricing/ privacy/ impressum/
  (app)/                    # eingeloggter Bereich (Sidebar-Shell)
    dashboard/  analyzer/  leads/  followups/
    scripts/  profile/  admin/  dm-typen/  plattformen/
  api/                      # analyze, generate, leads, followups, scripts,
                            # profiles, export, admin, usage, webhooks
components/                 # UI- & Feature-Komponenten
lib/
  dm/                       # Klassifizierung & Generator-Logik
  ai/                       # Provider-Abstraktion (+ Placeholder)
  export.ts  lemonsqueezy.ts  usage.ts  validation.ts  …
prisma/
  schema.prisma  seed.ts    # 11 Modelle + Demo-Seed
```

---

## 🧠 Generator-Logik

Alles regelbasiert in [`lib/dm/`](lib/dm/) – **kein externes KI-API nötig**:

| Datei | Aufgabe |
| --- | --- |
| `classifier.ts` | Erkennung von Anfrage-Typ, Stimmung, Dringlichkeit, Einwand |
| `leadScorer.ts` | Lead Score 0–100 inkl. Faktoren |
| `replyGenerator.ts` | Setzt die 8 Antwortvarianten zusammen |
| `followupGenerator.ts` | Follow-ups nach 1 / 3 / 7 Tagen |
| `platformAdapter.ts` | Länge, Emoji-Dichte & Stil je Plattform |
| `objectionHandler.ts` | Einwandbehandlung (zu teuer, keine Zeit, überlegen, Reklamation) |
| `templates.ts` | Template-Bank pro Anfrage-Typ (Du/Sie & Tonalität) |

---

## 🤖 Echte KI aktivieren (optional)

Standardmäßig läuft alles über den **Template-Provider** (ohne externe API). Die Provider-Schicht liegt in [`lib/ai/`](lib/ai/):

1. SDK installieren (z. B. `npm install openai` oder `npm install @anthropic-ai/sdk`).
2. API-Key in `.env` setzen und `AI_PROVIDER` umstellen (`openai` | `claude` | `deepseek`).
3. Im jeweiligen Placeholder-Provider den API-Call einbauen – fertige Prompts liefert `lib/ai/prompt.ts`.

Solange die Integration nicht steht, fallen die Placeholder automatisch auf den Template-Provider zurück – die App bleibt **immer** funktionsfähig.

---

## 💳 Lemon Squeezy / Monetarisierung

| Plan | Preis | Antwort-Limit |
| --- | --- | --- |
| **Lite** | 19 € einmalig (DM Template Pack) | 100 / Monat |
| **Pro** | 9 € / Monat | 300 / Monat |
| **Business** | 29 € / Monat | unbegrenzt *(Platzhalter)* |
| **Agency** | 79 € / Monat | unbegrenzt + mehrere Profile *(Platzhalter)* |

Aktivierung: Produkte/Varianten in Lemon Squeezy anlegen, Variablen in `.env` setzen
(`LEMON_SQUEEZY_API_KEY`, `LEMON_SQUEEZY_WEBHOOK_SECRET`, `LEMON_SQUEEZY_STORE_ID`,
`NEXT_PUBLIC_LEMON_SQUEEZY_*_CHECKOUT_URL`) und Webhook auf `/api/webhooks/lemon-squeezy` zeigen lassen.
Die Route prüft die **HMAC-Signatur**, legt Lizenzschlüssel an und aktualisiert Abo-Status & Usage-Limit.

> Im MVP findet **keine echte Zahlung** statt – die Struktur ist vollständig vorbereitet.

---

## 🔐 Sicherheit & Grenzen

- ❌ **Keine** echten Social-Media-Logins · **kein** automatischer Versand · **kein** Scraping
- ✅ Nachrichten werden manuell eingefügt, Antworten manuell kopiert
- ✅ Keine Secrets im Code – ausschließlich über `.env` (Vorlage: `.env.example`)
- ✅ Serverseitige Validierung mit **Zod**
- ✅ Datenschutz- & Impressum-Platzhalter unter `/privacy` und `/impressum`
- ⚠️ **Nutzer sind selbst für die Einhaltung der Plattform-Regeln verantwortlich.**

---

## ☁️ Deployment

Empfohlen: **[Vercel](https://vercel.com/)**.

> SQLite eignet sich nur für lokale/Einzel-Instanz-Nutzung. Für ein Mehrnutzer-Deployment auf einer
> serverlosen Plattform empfiehlt sich **PostgreSQL** (z. B. Neon/Supabase): in
> `prisma/schema.prisma` `provider = "postgresql"` setzen, `DATABASE_URL` anpassen, `prisma migrate` ausführen.

1. Repository in Vercel importieren.
2. Umgebungsvariablen im Vercel-Dashboard hinterlegen.
3. Deploy (Build-Command `npm run build`).

---

## 🛣️ Roadmap

- [ ] Echte KI-Integration (OpenAI / Claude / DeepSeek) finalisieren
- [ ] Authentifizierung & Multi-User (NextAuth)
- [ ] PostgreSQL-Migration für Produktion
- [ ] Lemon-Squeezy-Live-Checkout
- [ ] Team-/Agency-Workspaces
- [ ] Analytics & A/B-Tests für Antwortvarianten

---

## 📄 Lizenz

[MIT](LICENSE) © Maurice Putinas

---

<div align="center">

**Viel Erfolg beim Verwandeln deiner DMs in Kunden! 🚀**

</div>
