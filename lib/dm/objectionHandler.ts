// Einwandbehandlung: liefert überzeugende, nicht aufdringliche Antworten
// auf typische Einwände – tonalitäts- & anredegerecht.

import type { Voice } from "@/lib/dm/text";

export type ObjectionKind = "price" | "discount" | "time" | "thinking" | "complaint";

export function handleObjection(kind: ObjectionKind, v: Voice): string {
  switch (kind) {
    case "price":
      return v.f(
        `Total verständlich – am Ende zählt, dass sich ${v.offer} für dich rechnet. Genau deshalb schauen wir vorab, ob es wirklich zu dir passt, statt dir einfach etwas zu verkaufen. Die meisten holen die Investition über das Ergebnis schnell wieder rein. Magst du mir kurz sagen, welches Ergebnis dir am wichtigsten ist?`,
        `Das kann ich gut nachvollziehen – am Ende zählt, dass sich ${v.offer} für Sie rechnet. Genau deshalb prüfen wir vorab, ob es wirklich zu Ihnen passt, statt einfach etwas zu verkaufen. Die meisten holen die Investition über das Ergebnis schnell wieder herein. Darf ich fragen, welches Ergebnis Ihnen am wichtigsten ist?`,
      );
    case "discount":
      return v.f(
        `Ich verstehe, dass der Preis ein Thema ist. Statt einfach Rabatt zu geben (und dann an Leistung zu sparen), schnüre ich dir lieber ein Paket, das genau zu deinem Budget passt. Sag mir, mit welchem Rahmen du rechnest – dann finden wir die beste Lösung für dich.`,
        `Ich verstehe, dass der Preis ein Thema ist. Statt einfach Rabatt zu geben (und dann an Leistung zu sparen), schnüre ich Ihnen lieber ein Paket, das genau zu Ihrem Budget passt. Nennen Sie mir Ihren Rahmen – dann finden wir die beste Lösung für Sie.`,
      );
    case "time":
      return v.f(
        `Alles gut, der richtige Zeitpunkt ist wichtig. Damit nichts untergeht: Soll ich mich in ein paar Tagen nochmal kurz bei dir melden, oder hast du schon einen groben Zeitrahmen im Kopf? So bleibst du flexibel und wir verlieren den Faden nicht.`,
        `Alles gut, der richtige Zeitpunkt ist wichtig. Damit nichts untergeht: Soll ich mich in ein paar Tagen noch einmal kurz melden, oder haben Sie bereits einen groben Zeitrahmen im Kopf? So bleiben Sie flexibel und wir verlieren den Faden nicht.`,
      );
    case "thinking":
      return v.f(
        `Macht total Sinn, das in Ruhe zu überlegen. Damit du eine fundierte Entscheidung triffst: Was ist für dich gerade die größte offene Frage? Die beantworte ich dir kurz und ehrlich – ganz ohne Druck.`,
        `Es macht absolut Sinn, das in Ruhe zu überlegen. Damit Sie eine fundierte Entscheidung treffen: Was ist für Sie gerade die größte offene Frage? Die beantworte ich Ihnen kurz und ehrlich – ganz ohne Druck.`,
      );
    case "complaint":
      return v.f(
        `Danke, dass du mir das direkt sagst – das ärgert mich ehrlich, so soll es nicht laufen. Ich kümmere mich persönlich darum. Schick mir bitte kurz die Details (Auftrag/Bestellung + was genau passiert ist), dann finde ich schnellstmöglich eine faire Lösung für dich.`,
        `Vielen Dank, dass Sie mir das direkt mitteilen – das ärgert mich ehrlich, so soll es nicht laufen. Ich kümmere mich persönlich darum. Senden Sie mir bitte kurz die Details (Auftrag/Bestellung + was genau passiert ist), dann finde ich schnellstmöglich eine faire Lösung für Sie.`,
      );
  }
}
