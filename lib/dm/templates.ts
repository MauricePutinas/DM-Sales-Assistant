// Template-Bank: liefert pro Anfrage-Typ Antwort-Bausteine für die
// verschiedenen Blickwinkel (kurz, ausführlich, Verkauf, Beratung, Qualifizierung).
// Alles regelbasiert – keine externe KI nötig.

import type { InquiryType } from "@/lib/dm/types";
import type { Voice } from "@/lib/dm/text";
import { handleObjection } from "@/lib/dm/objectionHandler";

export type BodyBuilder = (v: Voice) => string;

export interface InquiryBodies {
  short: BodyBuilder;
  detailed: BodyBuilder;
  sales: BodyBuilder;
  consult: BodyBuilder;
  qualify: BodyBuilder;
}

function cap(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function priceFragment(v: Voice, fallback: string): string {
  return v.price ? `liegt bei ${v.price}` : fallback;
}

// ---------------------------------------------------------------------------
// Bausteine pro Anfrage-Typ
// ---------------------------------------------------------------------------

const PRICE: InquiryBodies = {
  short: (v) =>
    `Klar, ${v.f("sag ich dir", "sage ich Ihnen")} gern! ${cap(v.offer)} ${priceFragment(
      v,
      "richtet sich nach Umfang & Ziel",
    )}. ${v.f("Sag mir", "Sagen Sie mir")} kurz, was ${v.f("du", "Sie")} genau ${v.f(
      "brauchst",
      "brauchen",
    )} – dann nenne ich ${v.f("dir", "Ihnen")} den exakten Preis.`,
  detailed: (v) =>
    `Gute Frage! Beim Preis kommt es darauf an, was ${v.f("du", "Sie")} wirklich ${v.f(
      "brauchst",
      "brauchen",
    )} – deshalb arbeite ich nicht mit Pauschalen von der Stange. ${cap(v.offer)} ${priceFragment(
      v,
      "bewegt sich je nach Umfang in einem fairen Rahmen",
    )}. So ${v.f("bekommst du", "bekommen Sie")} genau das, was Wirkung bringt, und ${v.f(
      "zahlst",
      "zahlen",
    )} nichts für Dinge, die ${v.f("du", "Sie")} nicht ${v.f("brauchst", "brauchen")}.`,
  sales: (v) =>
    `Super, dass ${v.f("du", "Sie")} ${v.f("fragst", "fragen")}! ${cap(v.offer)} ${priceFragment(
      v,
      "ist eine Investition, die sich über das Ergebnis schnell rechnet",
    )}. Wenn ${v.f("du", "Sie")} ${v.f("magst", "möchten")}, sichern wir ${v.f(
      "dir",
      "Ihnen",
    )} direkt einen Platz – ${v.f("dann legen wir los", "dann legen wir los")}.`,
  consult: (v) =>
    `Bevor ich ${v.f("dir", "Ihnen")} eine Zahl nenne, die am Ziel vorbeigeht: Lass uns kurz schauen, was ${v.f(
      "du",
      "Sie",
    )} ${v.f("erreichen willst", "erreichen möchten")}. Dann bekommt ${v.f("du", "Sie")} einen Preis, der wirklich zu ${v.f(
      "deinem",
      "Ihrem",
    )} Vorhaben passt – fair und transparent.`,
  qualify: (v) =>
    `Damit ich ${v.f("dir", "Ihnen")} den passenden Preis nennen kann: Was genau ${v.f(
      "möchtest du",
      "möchten Sie",
    )} erreichen, bis wann ${v.f("brauchst du's", "brauchen Sie es")}, und ${v.f(
      "hast du",
      "haben Sie",
    )} schon einen groben Budgetrahmen im Kopf?`,
};

const INFO: InquiryBodies = {
  short: (v) =>
    `Sehr gern! Kurz gesagt: ${cap(v.offer)} hilft ${v.f("dir", "Ihnen")}, schneller ans Ziel zu kommen. Was genau ${v.f(
      "möchtest du",
      "möchten Sie",
    )} wissen?`,
  detailed: (v) =>
    `Klar, gebe ich ${v.f("dir", "Ihnen")} gern einen Überblick! Mit ${v.offer} ${v.f(
      "bekommst du",
      "bekommen Sie",
    )} eine Lösung, die genau auf ${v.f("dein", "Ihr")} Ziel ausgerichtet ist – ohne unnötigen Schnickschnack. Damit ich ${v.f(
      "dir",
      "Ihnen",
    )} die wirklich relevanten Infos schicke statt einer Textwand: Worauf kommt es ${v.f("dir", "Ihnen")} am meisten an?`,
  sales: (v) =>
    `Gerne! Statt ${v.f("dich", "Sie")} mit Infos zu überschütten, zeige ich ${v.f(
      "dir",
      "Ihnen",
    )} am besten direkt am Beispiel, was ${v.offer} bringt. ${v.cta}`,
  consult: (v) =>
    `Sehr gern erkläre ich ${v.f("dir", "Ihnen")} alles in Ruhe. Damit es konkret wird: Wo ${v.f(
      "stehst du",
      "stehen Sie",
    )} gerade und was soll sich verbessern? Dann sage ich ${v.f("dir", "Ihnen")} ehrlich, ob und wie ${v.offer} ${v.f(
      "dir",
      "Ihnen",
    )} hilft.`,
  qualify: (v) =>
    `Damit ich ${v.f("dir", "Ihnen")} genau die passenden Infos gebe: Was ist ${v.f("dein", "Ihr")} Ziel, und ${v.f(
      "wo hakt es",
      "wo hakt es",
    )} aktuell am meisten?`,
};

const INTERESTED: InquiryBodies = {
  short: (v) =>
    `Stark, das freut mich${v.emoji(" 🙌")}! Lass uns starten. ${v.f("Sag mir", "Sagen Sie mir")} kurz ${v.f(
      "dein",
      "Ihr",
    )} Ziel, dann zeige ich ${v.f("dir", "Ihnen")} den schnellsten Weg dahin.`,
  detailed: (v) =>
    `Mega, dass ${v.offer} ${v.f("dich", "Sie")} anspricht${v.emoji(" 🙌")}! Damit wir keine Zeit verlieren und direkt das Richtige angehen: Erzähl mir kurz, was ${v.f(
      "du",
      "Sie",
    )} ${v.f("erreichen willst", "erreichen möchten")} und bis wann. Dann schlage ich ${v.f(
      "dir",
      "Ihnen",
    )} die besten nächsten Schritte vor – unkompliziert.`,
  sales: (v) =>
    `Perfekt – dann machen wir Nägel mit Köpfen! Ich halte ${v.f("dir", "Ihnen")} einen Platz frei. ${v.cta}`,
  consult: (v) =>
    `Freut mich, dass ${v.f("du", "Sie")} Interesse ${v.f("hast", "haben")}! Lass uns kurz schauen, ob es wirklich zu ${v.f(
      "dir",
      "Ihnen",
    )} passt – ich berate ehrlich. Was ist gerade ${v.f("deine", "Ihre")} größte Herausforderung?`,
  qualify: (v) =>
    `Klasse! Damit ich ${v.f("dir", "Ihnen")} das passende Setup vorschlage: Was ist ${v.f("dein", "Ihr")} Ziel, ${v.f(
      "dein",
      "Ihr",
    )} Zeitrahmen – und ${v.f("entscheidest du", "entscheiden Sie")} allein oder im Team?`,
};

const HELP: InquiryBodies = {
  short: (v) =>
    `Auf jeden Fall – dafür bin ich da! Beschreib mir kurz, worum es geht, dann sage ich ${v.f(
      "dir",
      "Ihnen",
    )}, wie ich ${v.f("dir", "Ihnen")} am besten helfe.`,
  detailed: (v) =>
    `Sehr gern helfe ich ${v.f("dir", "Ihnen")}! Genau dafür gibt es ${v.offer}. Damit ich ${v.f(
      "dir",
      "Ihnen",
    )} keine Standardantwort gebe, sondern eine echte Lösung: Was genau ${v.f(
      "möchtest du",
      "möchten Sie",
    )} erreichen und was hat bisher nicht geklappt?`,
  sales: (v) =>
    `Klar helfe ich ${v.f("dir", "Ihnen")} – und zwar so, dass es nachhaltig wirkt. Am schnellsten klären wir das im direkten Austausch. ${v.cta}`,
  consult: (v) =>
    `Sehr gern. Erzähl mir in zwei, drei Sätzen, wo der Schuh drückt – dann sage ich ${v.f(
      "dir",
      "Ihnen",
    )} ehrlich, ob ich der/die Richtige dafür bin und wie der beste Weg aussieht.`,
  qualify: (v) =>
    `Damit ich gezielt helfen kann: Was ist das konkrete Problem, seit wann besteht es, und was ${v.f(
      "hast du",
      "haben Sie",
    )} schon probiert?`,
};

const TOO_EXPENSIVE: InquiryBodies = {
  short: (v) =>
    v.f(
      `Verstehe ich. Entscheidend ist, dass sich ${v.offer} für dich lohnt. Was wäre dir das richtige Ergebnis wert?`,
      `Das verstehe ich. Entscheidend ist, dass sich ${v.offer} für Sie lohnt. Was wäre Ihnen das richtige Ergebnis wert?`,
    ),
  detailed: (v) => handleObjection("price", v),
  sales: (v) =>
    v.f(
      `Fair – aber günstig hilft nichts, wenn das Ergebnis fehlt. Lass uns ein Paket bauen, das sich rechnet. Was ist dein wichtigstes Ziel? Dann zeige ich dir den ROI ganz konkret.`,
      `Fair – aber günstig hilft nichts, wenn das Ergebnis fehlt. Lassen Sie uns ein Paket bauen, das sich rechnet. Was ist Ihr wichtigstes Ziel? Dann zeige ich Ihnen den ROI ganz konkret.`,
    ),
  consult: (v) => handleObjection("price", v),
  qualify: (v) =>
    v.f(
      `Damit wir eine Lösung finden, die passt: Mit welchem Budgetrahmen rechnest du ungefähr – und was ist dir am wichtigsten?`,
      `Damit wir eine Lösung finden, die passt: Mit welchem Budgetrahmen rechnen Sie ungefähr – und was ist Ihnen am wichtigsten?`,
    ),
};

const LATER: InquiryBodies = {
  short: (v) =>
    v.f(
      `Alles klar! Soll ich mich in ein paar Tagen nochmal kurz melden, damit's nicht untergeht?`,
      `Alles klar! Soll ich mich in ein paar Tagen noch einmal kurz melden, damit es nicht untergeht?`,
    ),
  detailed: (v) => handleObjection("time", v),
  sales: (v) =>
    v.f(
      `Kein Stress! Damit du den guten Zeitpunkt nicht verpasst, halte ich dir die Tür offen. Passt es besser nächste Woche – oder gibt's noch eine offene Frage, die dich zögern lässt?`,
      `Kein Stress! Damit Sie den guten Zeitpunkt nicht verpassen, halte ich Ihnen die Tür offen. Passt es besser nächste Woche – oder gibt es noch eine offene Frage, die Sie zögern lässt?`,
    ),
  consult: (v) => handleObjection("time", v),
  qualify: (v) =>
    v.f(
      `Damit ich mich passend melde: Wann wäre für dich ein guter Zeitpunkt – und gibt es etwas, das ich dir bis dahin noch beantworten soll?`,
      `Damit ich mich passend melde: Wann wäre für Sie ein guter Zeitpunkt – und gibt es etwas, das ich Ihnen bis dahin noch beantworten soll?`,
    ),
};

const SEND_OFFER: InquiryBodies = {
  short: (v) =>
    `Sehr gern! Damit das Angebot wirklich passt, brauche ich nur kurz ${v.f("dein", "Ihr")} Ziel und den groben Umfang – dann ${v.f(
      "hast du's",
      "haben Sie es",
    )} zeitnah im Postfach.`,
  detailed: (v) =>
    `Mach ich ${v.f("dir", "Ihnen")} gern fertig! Damit es kein 08/15-Angebot wird, sondern eins, das wirklich sitzt, brauche ich drei Dinge: 1) ${v.f(
      "dein",
      "Ihr",
    )} Ziel, 2) den ungefähren Umfang und 3) ${v.f("deinen", "Ihren")} Zeitrahmen${
      v.price ? "" : " (Budgetrahmen hilft auch)"
    }. Sobald ich das habe, ${v.f("bekommst du", "bekommen Sie")} ein klares, faires Angebot.`,
  sales: (v) =>
    `Top, das mache ich ${v.f("dir", "Ihnen")} fertig! Am schnellsten geht's, wenn wir kurz die Eckdaten klären. ${v.cta}`,
  consult: (v) =>
    `Sehr gern. Bevor ich ${v.f("dir", "Ihnen")} ein Angebot schicke, will ich sichergehen, dass es wirklich das Richtige ist. Erzähl mir kurz, was ${v.f(
      "du",
      "Sie",
    )} ${v.f("vorhast", "vorhaben")} – dann wird das Angebot punktgenau.`,
  qualify: (v) =>
    `Klar! Für ein treffsicheres Angebot: Was ist das Ziel, welcher Umfang schwebt ${v.f(
      "dir",
      "Ihnen",
    )} vor, und bis wann soll es fertig sein?`,
};

const COOPERATION: InquiryBodies = {
  short: (v) =>
    `Klingt spannend! Erzähl mir kurz, was ${v.f("dir", "Ihnen")} vorschwebt – dann schaue ich, ob's für beide Seiten passt.`,
  detailed: (v) =>
    `Danke für die Anfrage – Kooperationen finde ich grundsätzlich super, wenn sie für beide Seiten Sinn ergeben${v.emoji(
      " 🙌",
    )}. Damit ich's einschätzen kann: Was genau ${v.f("schwebt dir", "schwebt Ihnen")} vor, welche Reichweite/Kanäle ${v.f(
      "bringst du",
      "bringen Sie",
    )} mit, und wie ${v.f("stellst du dir", "stellen Sie sich")} die Zusammenarbeit vor (bezahlt, Tausch, Affiliate)?`,
  sales: (v) =>
    `Sehr gern! Damit wir nicht lange hin und her schreiben: Schick mir kurz ${v.f("dein", "Ihr")} Konzept + die Eckdaten, dann sage ich ${v.f(
      "dir",
      "Ihnen",
    )} schnell, ob und wie wir das aufziehen.`,
  consult: (v) =>
    `Spannend! Bevor wir ins Detail gehen: Was ist das Ziel der Kooperation und was hätten beide Seiten konkret davon? Dann finde ich, ob's wirklich passt.`,
  qualify: (v) =>
    `Damit ich's einordnen kann: Wer ${v.f("bist du / deine Marke", "sind Sie / Ihre Marke")}, welche Reichweite ${v.f(
      "bringst du",
      "bringen Sie",
    )} mit, und welche Form der Zusammenarbeit ${v.f("stellst du dir", "stellen Sie sich")} vor?`,
};

const COMPLAINT: InquiryBodies = {
  short: (v) =>
    v.f(
      `Das tut mir leid – das kläre ich für dich. Schick mir bitte kurz die Details, dann finde ich schnell eine Lösung.`,
      `Das tut mir leid – das kläre ich für Sie. Senden Sie mir bitte kurz die Details, dann finde ich schnell eine Lösung.`,
    ),
  detailed: (v) => handleObjection("complaint", v),
  sales: (v) => handleObjection("complaint", v),
  consult: (v) => handleObjection("complaint", v),
  qualify: (v) =>
    v.f(
      `Damit ich das schnell löse: Um welchen Auftrag/welche Bestellung geht es, was genau ist passiert, und wie sieht für dich die ideale Lösung aus?`,
      `Damit ich das schnell löse: Um welchen Auftrag/welche Bestellung geht es, was genau ist passiert, und wie sieht für Sie die ideale Lösung aus?`,
    ),
};

const APPOINTMENT: InquiryBodies = {
  short: (v) =>
    v.link
      ? `Klar, machen wir! Such ${v.f("dir", "sich")} gern direkt einen Termin aus: ${v.link}`
      : v.f(
          `Klar, machen wir! Wann passt es dir diese oder nächste Woche am besten? Dann halte ich dir den Slot frei.`,
          `Klar, machen wir! Wann passt es Ihnen diese oder nächste Woche am besten? Dann halte ich Ihnen den Slot frei.`,
        ),
  detailed: (v) =>
    `Sehr gern! Ein kurzes Gespräch ist meist der schnellste Weg${v.emoji(" 🙂")}. ${
      v.link
        ? `Such ${v.f("dir", "sich")} einfach einen Slot, der ${v.f("dir", "Ihnen")} passt: ${v.link}`
        : v.f(
            `Sag mir 2–3 Zeitfenster, die dir passen, dann bestätige ich dir direkt einen Termin.`,
            `Nennen Sie mir 2–3 Zeitfenster, die Ihnen passen, dann bestätige ich Ihnen direkt einen Termin.`,
          )
    }`,
  sales: (v) =>
    v.link
      ? `Perfekt – lass uns sprechen! Hier direkt buchen: ${v.link}`
      : v.f(
          `Perfekt – lass uns sprechen! Gib mir zwei Zeitfenster, die dir passen, und wir machen es fix.`,
          `Perfekt – lassen Sie uns sprechen! Geben Sie mir zwei Zeitfenster, die Ihnen passen, und wir machen es fix.`,
        ),
  consult: (v) =>
    v.f(
      `Gern! Ein kurzes, unverbindliches Gespräch reicht, um zu sehen, ob es passt. Wann hast du diese Woche 15 Minuten?`,
      `Gern! Ein kurzes, unverbindliches Gespräch reicht, um zu sehen, ob es passt. Wann hätten Sie diese Woche 15 Minuten?`,
    ),
  qualify: (v) =>
    v.f(
      `Damit das Gespräch für dich was bringt: Worum soll es konkret gehen und was ist dein Ziel? Und welche Zeitfenster passen dir?`,
      `Damit das Gespräch für Sie etwas bringt: Worum soll es konkret gehen und was ist Ihr Ziel? Und welche Zeitfenster passen Ihnen?`,
    ),
};

const URGENT: InquiryBodies = {
  short: (v) =>
    v.f(
      `Verstanden, das eilt! Sag mir kurz die Deadline und den Umfang, dann sage ich dir sofort, ob ich's schaffe.`,
      `Verstanden, das eilt! Nennen Sie mir kurz die Deadline und den Umfang, dann sage ich Ihnen sofort, ob ich es schaffe.`,
    ),
  detailed: (v) =>
    `Alles klar, ich nehme das ernst${v.emoji(" ⚡")}! Dringende Anfragen kann ich oft schnell einschieben. Damit ich ${v.f(
      "dir",
      "Ihnen",
    )} sofort eine verlässliche Aussage gebe: Bis wann ${v.f("brauchst du's", "brauchen Sie es")} genau und was ist der Umfang? Dann sage ich ${v.f(
      "dir",
      "Ihnen",
    )} direkt, ob und wie wir das hinbekommen.`,
  sales: (v) =>
    v.f(
      `Kein Problem, Tempo ist meine Stärke. Lass uns das jetzt fix machen – schick mir die Eckdaten + Deadline, dann starte ich umgehend.`,
      `Kein Problem, Tempo ist meine Stärke. Lassen Sie es uns jetzt fix machen – senden Sie mir die Eckdaten + Deadline, dann starte ich umgehend.`,
    ),
  consult: (v) =>
    v.f(
      `Klar, lass uns das schnell sortieren. Was genau brauchst du bis wann? Dann sage ich dir ehrlich, was realistisch ist und wie wir es sauber hinbekommen.`,
      `Klar, lassen Sie es uns schnell sortieren. Was genau brauchen Sie bis wann? Dann sage ich Ihnen ehrlich, was realistisch ist und wie wir es sauber hinbekommen.`,
    ),
  qualify: (v) =>
    v.f(
      `Damit ich sofort reagieren kann: Was ist die genaue Deadline, der Umfang und das Budget? Mit diesen drei Infos sage ich dir direkt zu oder ab.`,
      `Damit ich sofort reagieren kann: Was ist die genaue Deadline, der Umfang und das Budget? Mit diesen drei Infos sage ich Ihnen direkt zu oder ab.`,
    ),
};

const DISCOUNT: InquiryBodies = {
  short: (v) =>
    v.f(
      `Verstehe! Statt einfach Rabatt gebe ich dir lieber ein Paket, das zu deinem Budget passt. Mit welchem Rahmen rechnest du?`,
      `Verstehe! Statt einfach Rabatt gebe ich Ihnen lieber ein Paket, das zu Ihrem Budget passt. Mit welchem Rahmen rechnen Sie?`,
    ),
  detailed: (v) => handleObjection("discount", v),
  sales: (v) =>
    v.f(
      `Ich arbeite mit fairen Preisen statt mit Rabattschlachten – dafür bekommst du volle Leistung. Bei größerem Umfang lässt sich aber was machen. Wie viel brauchst du?`,
      `Ich arbeite mit fairen Preisen statt mit Rabattschlachten – dafür bekommen Sie volle Leistung. Bei größerem Umfang lässt sich aber etwas machen. Wie viel benötigen Sie?`,
    ),
  consult: (v) => handleObjection("discount", v),
  qualify: (v) =>
    v.f(
      `Damit ich dir entgegenkommen kann: Welches Budget hast du im Kopf und wie groß ist der Umfang? Dann finde ich die beste Lösung für dich.`,
      `Damit ich Ihnen entgegenkommen kann: Welches Budget haben Sie im Kopf und wie groß ist der Umfang? Dann finde ich die beste Lösung für Sie.`,
    ),
};

const UNKNOWN: InquiryBodies = {
  short: (v) =>
    `Danke für ${v.f("deine", "Ihre")} Nachricht! Erzähl mir kurz, worum's geht, dann helfe ich ${v.f(
      "dir",
      "Ihnen",
    )} direkt weiter.`,
  detailed: (v) =>
    `Danke für ${v.f("deine", "Ihre")} Nachricht! Damit ich ${v.f("dir", "Ihnen")} bestmöglich helfe, sag mir kurz, was ${v.f(
      "du",
      "Sie",
    )} ${v.f("brauchst", "brauchen")} oder welches Ziel ${v.f("du hast", "Sie haben")} – dann gebe ich ${v.f(
      "dir",
      "Ihnen",
    )} eine klare Empfehlung.`,
  sales: (v) =>
    `Danke für ${v.f("deine", "Ihre")} Nachricht! Am schnellsten finden wir im direkten Austausch heraus, wie ${v.offer} ${v.f(
      "dir",
      "Ihnen",
    )} hilft. ${v.cta}`,
  consult: (v) =>
    `Gern helfe ich ${v.f("dir", "Ihnen")} weiter. Beschreib mir kurz ${v.f("deine", "Ihre")} Situation, dann sage ich ${v.f(
      "dir",
      "Ihnen",
    )} ehrlich, was der beste nächste Schritt ist.`,
  qualify: (v) =>
    `Damit ich gezielt helfen kann: Was ist ${v.f("dein", "Ihr")} Ziel, ${v.f("dein", "Ihr")} Zeitrahmen und worauf kommt es ${v.f(
      "dir",
      "Ihnen",
    )} am meisten an?`,
};

export const INQUIRY_BODIES: Record<InquiryType, InquiryBodies> = {
  price: PRICE,
  info: INFO,
  interested: INTERESTED,
  help: HELP,
  too_expensive: TOO_EXPENSIVE,
  later: LATER,
  send_offer: SEND_OFFER,
  cooperation: COOPERATION,
  complaint: COMPLAINT,
  appointment: APPOINTMENT,
  urgent: URGENT,
  discount: DISCOUNT,
  unknown: UNKNOWN,
};
