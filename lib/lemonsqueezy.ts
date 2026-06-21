// Lemon Squeezy: Plan-Definitionen, Usage-Limits & Checkout-Vorbereitung.
// Hinweis: Alles ist als Platzhalter angelegt – es findet keine echte
// Zahlung statt. Checkout-Links kommen aus den NEXT_PUBLIC_*-Env-Variablen.

export type PlanId = "free" | "lite" | "pro" | "business" | "agency";

export const UNLIMITED = -1;

export interface PlanDef {
  id: PlanId;
  name: string;
  price: string;
  interval: "einmalig" | "monatlich" | "kostenlos";
  /** Antwort-Limit pro Monat. UNLIMITED (-1) = unbegrenzt. */
  replyLimit: number;
  /** Anzahl Angebotsprofile. UNLIMITED (-1) = unbegrenzt. */
  profileLimit: number;
  tagline: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
  /** Name der Env-Variable mit dem Checkout-Link. */
  checkoutEnv?: string;
}

export const PLANS: Record<PlanId, PlanDef> = {
  free: {
    id: "free",
    name: "Free",
    price: "0 €",
    interval: "kostenlos",
    replyLimit: 20,
    profileLimit: 1,
    tagline: "Zum Ausprobieren",
    features: [
      "20 Antworten / Monat",
      "Alle Plattformen",
      "1 Angebotsprofil",
      "Lead Pipeline (Basis)",
    ],
  },
  lite: {
    id: "lite",
    name: "Lite",
    price: "19 €",
    interval: "einmalig",
    replyLimit: 100,
    profileLimit: 1,
    tagline: "DM Template Pack",
    badge: "Lifetime",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_LITE_CHECKOUT_URL",
    features: [
      "Komplettes DM Template Pack",
      "100 Antworten / Monat",
      "Sales Script Library",
      "Export (CSV, Markdown, JSON)",
    ],
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: "9 €",
    interval: "monatlich",
    replyLimit: 300,
    profileLimit: 3,
    tagline: "Für aktive Creator & Selbstständige",
    highlight: true,
    badge: "Beliebt",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_PRO_CHECKOUT_URL",
    features: [
      "300 Antworten / Monat",
      "Alle Plattformen & Tonalitäten",
      "Lead Pipeline & Follow-up Center",
      "3 Angebotsprofile",
      "Voller Export",
    ],
  },
  business: {
    id: "business",
    name: "Business",
    price: "29 €",
    interval: "monatlich",
    replyLimit: UNLIMITED,
    profileLimit: 10,
    tagline: "Für Vielnutzer & kleine Teams",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_BUSINESS_CHECKOUT_URL",
    features: [
      "Unbegrenzte Antworten",
      "10 Angebotsprofile",
      "Priorisierte Templates",
      "Voller Export & Verlauf",
    ],
  },
  agency: {
    id: "agency",
    name: "Agency",
    price: "79 €",
    interval: "monatlich",
    replyLimit: UNLIMITED,
    profileLimit: UNLIMITED,
    tagline: "Für Agenturen mit vielen Kunden",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_AGENCY_CHECKOUT_URL",
    features: [
      "Unbegrenzte Antworten",
      "Unbegrenzte Angebotsprofile",
      "Mehrere Marken/Kunden verwalten",
      "Alle Features inklusive",
    ],
  },
};

export const PLAN_ORDER: PlanId[] = ["lite", "pro", "business", "agency"];

export function getPlan(plan: string | null | undefined): PlanDef {
  return PLANS[(plan as PlanId) ?? "free"] ?? PLANS.free;
}

export function getReplyLimit(plan: string | null | undefined): number {
  return getPlan(plan).replyLimit;
}

export function isUnlimited(limit: number): boolean {
  return limit === UNLIMITED;
}

export function formatLimit(limit: number): string {
  return isUnlimited(limit) ? "unbegrenzt" : String(limit);
}

/** Liest den Checkout-Link aus der passenden NEXT_PUBLIC_-Env-Variable. */
export function getCheckoutUrl(plan: PlanId): string {
  const map: Record<string, string | undefined> = {
    lite: process.env.NEXT_PUBLIC_LEMON_SQUEEZY_LITE_CHECKOUT_URL,
    pro: process.env.NEXT_PUBLIC_LEMON_SQUEEZY_PRO_CHECKOUT_URL,
    business: process.env.NEXT_PUBLIC_LEMON_SQUEEZY_BUSINESS_CHECKOUT_URL,
    agency: process.env.NEXT_PUBLIC_LEMON_SQUEEZY_AGENCY_CHECKOUT_URL,
  };
  return map[plan] || "";
}
