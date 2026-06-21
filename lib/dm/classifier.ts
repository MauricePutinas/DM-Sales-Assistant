// Regelbasierte Klassifizierung eingehender DMs (kein externes KI-API nötig).
// Erkennt Anfrage-Typ, Stimmung, Kaufinteresse, Dringlichkeit, Einwand
// und fehlende Informationen. Funktioniert für deutsche und einfache
// englische Nachrichten.

import type { Classification, InquiryType, Level, Sentiment } from "@/lib/dm/types";
import { INQUIRY_LABELS } from "@/lib/constants";

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ä]/g, "ae")
    .replace(/[ö]/g, "oe")
    .replace(/[ü]/g, "ue")
    .replace(/[ß]/g, "ss")
    .replace(/\s+/g, " ")
    .trim();
}

interface Rule {
  type: InquiryType;
  weight: number;
  patterns: RegExp[];
}

// Reihenfolge & Gewichtung: starke Signale (Einwände, Reklamation) gewinnen.
const RULES: Rule[] = [
  {
    type: "too_expensive",
    weight: 5,
    patterns: [
      /zu teuer/,
      /zu viel/,
      /zu hoch/,
      /zu teue?r/,
      /teuer/,
      /preis ist (hoch|heftig)/,
      /budget (reicht|ist) ?(nicht|knapp)?/,
      /kann.* mir.* nicht leisten/,
      /too expensive/,
      /out of budget/,
    ],
  },
  {
    type: "discount",
    weight: 5,
    patterns: [
      /rabatt/,
      /nachlass/,
      /guenstiger/,
      /preisnachlass/,
      /geht da noch was/,
      /etwas am preis/,
      /discount/,
      /deal/,
    ],
  },
  {
    type: "complaint",
    weight: 6,
    patterns: [
      /reklamation/,
      /beschwerde/,
      /funktioniert nicht/,
      /unzufrieden/,
      /enttaeuscht/,
      /problem mit/,
      /geht nicht/,
      /kaputt/,
      /fehler/,
      /nicht erhalten/,
      /will mein geld zurueck/,
      /refund/,
      /complaint/,
    ],
  },
  {
    type: "cooperation",
    weight: 5,
    patterns: [
      /kooperation/,
      /zusammenarbeit/,
      /zusammen arbeiten/,
      /collab/,
      /partnerschaft/,
      /gemeinsam/,
      /barter/,
      /gegen produkt/,
      /kooperieren/,
      /partner werden/,
    ],
  },
  {
    type: "urgent",
    weight: 4,
    patterns: [
      /dringend/,
      /asap/,
      /so schnell wie moeglich/,
      /eilt/,
      /sofort/,
      /noch heute/,
      /brauche das (heute|morgen|jetzt)/,
      /deadline/,
      /zeitkritisch/,
      /urgent/,
    ],
  },
  {
    type: "appointment",
    weight: 4,
    patterns: [
      /termin/,
      /call/,
      /telefonat/,
      /zoom/,
      /meeting/,
      /kennenlernen/,
      /wann (hast|haben|passt|koennen)/,
      /slot/,
      /verfuegbar/,
      /buchen.*termin/,
      /appointment/,
    ],
  },
  {
    type: "send_offer",
    weight: 4,
    patterns: [
      /angebot/,
      /schick.* mir/,
      /schicken sie mir/,
      /proposal/,
      /kostenvoranschlag/,
      /unverbindliches angebot/,
      /mach.* mir.* angebot/,
      /quote/,
    ],
  },
  {
    type: "price",
    weight: 3,
    patterns: [
      /was kostet/,
      /wie viel kostet/,
      /wie teuer/,
      /preis/,
      /kosten/,
      /\bpreise\b/,
      /how much/,
      /price/,
      /was nimmst du/,
      /was verlangst du/,
    ],
  },
  {
    type: "later",
    weight: 3,
    patterns: [
      /melde mich (spaeter|nochmal|wieder)/,
      /spaeter nochmal/,
      /aktuell keine zeit/,
      /gerade keine zeit/,
      /muss (mir.*)?ueberlegen/,
      /ueberlege (es|noch|mir)/,
      /schlafe drueber/,
      /komme darauf zurueck/,
      /melde mich/,
      /vielleicht spaeter/,
      /get back to you/,
    ],
  },
  {
    type: "interested",
    weight: 3,
    patterns: [
      /interessiert/,
      /interesse/,
      /will (das|gerne|ich)/,
      /moechte (gerne|das|ich)/,
      /klingt (gut|interessant|spannend)/,
      /bin dabei/,
      /wie kann ich (starten|buchen)/,
      /loslegen/,
      /interested/,
      /sign me up/,
    ],
  },
  {
    type: "info",
    weight: 2,
    patterns: [
      /mehr infos/,
      /mehr informationen/,
      /details/,
      /wie funktioniert/,
      /erzaehl mir mehr/,
      /was genau/,
      /wie laeuft/,
      /infos?\b/,
      /tell me more/,
      /more info/,
    ],
  },
  {
    type: "help",
    weight: 2,
    patterns: [
      /kannst du (mir )?helfen/,
      /brauche hilfe/,
      /hilfe/,
      /unterstuetzung/,
      /koennt ihr/,
      /macht ihr auch/,
      /bietest du/,
      /can you help/,
      /need help/,
    ],
  },
];

const POSITIVE = [
  "super",
  "toll",
  "gerne",
  "freue",
  "interessant",
  "spannend",
  "perfekt",
  "mega",
  "cool",
  "danke",
  "klasse",
  "geil",
  "stark",
  "ja gerne",
  "klingt gut",
];

const NEGATIVE = [
  "nicht",
  "kein",
  "schlecht",
  "enttaeuscht",
  "leider",
  "problem",
  "nervt",
  "unzufrieden",
  "schade",
  "teuer",
  "zu viel",
  "kaputt",
  "aerger",
  "warte schon",
];

const URGENCY_HIGH = [
  "dringend",
  "asap",
  "sofort",
  "noch heute",
  "eilt",
  "schnell",
  "deadline",
  "jetzt",
  "morgen",
];
const URGENCY_MEDIUM = ["diese woche", "bald", "zeitnah", "demnaechst", "naechste woche"];

const BUYING_HIGH = [
  "kaufen",
  "buchen",
  "will",
  "starten",
  "loslegen",
  "angebot",
  "wann koennen wir",
  "wie kann ich starten",
  "bin dabei",
  "sofort",
];
const BUYING_MEDIUM = ["interessiert", "vielleicht", "ueberlege", "infos", "details", "klingt gut"];
const BUYING_LOW = ["nur mal", "schauen", "spaeter", "keine zeit", "irgendwann", "unverbindlich"];

function countHits(haystack: string, needles: string[]): number {
  return needles.reduce((acc, n) => (haystack.includes(n) ? acc + 1 : acc), 0);
}

function detectSentiment(text: string): Sentiment {
  const pos = countHits(text, POSITIVE);
  const neg = countHits(text, NEGATIVE);
  if (neg > pos && neg > 0) return "negative";
  if (pos > neg && pos > 0) return "positive";
  return "neutral";
}

function detectUrgency(text: string): Level {
  if (countHits(text, URGENCY_HIGH) > 0) return "high";
  if (countHits(text, URGENCY_MEDIUM) > 0) return "medium";
  return "low";
}

function detectBuyingInterest(text: string, type: InquiryType): Level {
  const high = countHits(text, BUYING_HIGH);
  const low = countHits(text, BUYING_LOW);
  // Typ-basierte Heuristik
  const strongTypes: InquiryType[] = ["interested", "send_offer", "appointment", "urgent", "price"];
  const weakTypes: InquiryType[] = ["later", "too_expensive", "complaint"];
  if (high > 0 || strongTypes.includes(type)) {
    if (low > high) return "medium";
    return "high";
  }
  if (weakTypes.includes(type) || low > 0) return "low";
  if (countHits(text, BUYING_MEDIUM) > 0) return "medium";
  return "medium";
}

function detectObjection(type: InquiryType, text: string): string | null {
  if (type === "too_expensive") return "Preis / Budget";
  if (type === "discount") return "Will Rabatt";
  if (type === "later") return "Zeit / Aufschub";
  if (/keine zeit/.test(text)) return "Zeit / Aufschub";
  if (/ueberlege|schlafe drueber/.test(text)) return "Noch am Überlegen";
  if (type === "complaint") return "Unzufriedenheit";
  return null;
}

const MISSING_INFO_BY_TYPE: Partial<Record<InquiryType, string[]>> = {
  price: ["Konkreter Umfang / Leistungspaket", "Budgetrahmen", "Gewünschter Starttermin"],
  info: ["Konkretes Ziel des Interessenten", "Zeitrahmen", "Budget"],
  interested: ["Konkrete Anforderungen", "Zeitrahmen", "Entscheidungsbefugnis"],
  help: ["Genaue Problemstellung", "Bisherige Lösungsversuche", "Zeitrahmen"],
  send_offer: ["Detaillierter Umfang", "Budget", "Deadline"],
  appointment: ["Wunschtermin / Zeitfenster", "Zeitzone", "Bevorzugter Kanal (Call/Zoom)"],
  cooperation: ["Reichweite / Kanäle", "Vorstellung der Zusammenarbeit", "Budget / Gegenleistung"],
  urgent: ["Genaue Deadline", "Umfang", "Budget"],
  too_expensive: ["Vorstellung vom Budget", "Wichtigste Prioritäten"],
  discount: ["Budgetrahmen", "Auftragsvolumen"],
  later: ["Konkreter Zeitpunkt für Rückmeldung", "Offene Fragen"],
  complaint: ["Bestell-/Auftragsnummer", "Genaue Beschreibung des Problems"],
  unknown: ["Konkretes Anliegen", "Ziel", "Zeitrahmen"],
};

function extractKeywords(original: string): string[] {
  const norm = normalize(original);
  const found = new Set<string>();
  for (const rule of RULES) {
    for (const p of rule.patterns) {
      const m = norm.match(p);
      if (m) found.add(m[0]);
    }
  }
  return Array.from(found).slice(0, 6);
}

export function classify(message: string): Classification {
  const text = normalize(message || "");

  // Score je Typ ermitteln
  const scores = new Map<InquiryType, number>();
  for (const rule of RULES) {
    let hits = 0;
    for (const p of rule.patterns) {
      if (p.test(text)) hits += 1;
    }
    if (hits > 0) {
      scores.set(rule.type, (scores.get(rule.type) ?? 0) + hits * rule.weight);
    }
  }

  let inquiryType: InquiryType = "unknown";
  let best = 0;
  let total = 0;
  for (const [type, score] of scores) {
    total += score;
    if (score > best) {
      best = score;
      inquiryType = type;
    }
  }

  const sentiment = detectSentiment(text);
  const urgency = detectUrgency(text);
  const buyingInterest = detectBuyingInterest(text, inquiryType);
  const objection = detectObjection(inquiryType, text);
  const missingInfo = MISSING_INFO_BY_TYPE[inquiryType] ?? MISSING_INFO_BY_TYPE.unknown!;
  const keywords = extractKeywords(message || "");
  const confidence = total > 0 ? Math.min(1, best / Math.max(total, best + 2)) : 0.25;

  return {
    inquiryType,
    inquiryLabel: INQUIRY_LABELS[inquiryType],
    sentiment,
    buyingInterest,
    urgency,
    objection,
    missingInfo,
    keywords,
    confidence: Math.round(confidence * 100) / 100,
  };
}
