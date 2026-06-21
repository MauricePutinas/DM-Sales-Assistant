// Demo-Daten + Seed-Funktion.
// WICHTIG: Diese Datei ist bewusst SELBST-ENTHALTEN (keine "@/..."-Imports),
// damit sie sowohl von Next.js als auch vom tsx-Seed-Skript geladen werden kann.

import { PrismaClient } from "@prisma/client";

export const DEMO_EMAIL = "demo@dmsales.app";

// --- Angebotsprofile -------------------------------------------------------
interface ProfileSeed {
  name: string;
  offer: string;
  audience: string;
  priceRange: string;
  bookingLink: string;
  website: string;
  preferredCta: string;
  tonality: string;
  formality: string;
  niche: string;
  noGoWords: string[];
  commonReplies: string[];
  isDefault?: boolean;
}

const PROFILES: ProfileSeed[] = [
  {
    name: "FlowAI Studio",
    offer: "KI-Automatisierungen für DMs, E-Mails & Termine",
    audience: "Coaches & Agenturen, die mehr Leads automatisiert betreuen wollen",
    priceRange: "ab 990 € Setup + 290 €/Monat",
    bookingLink: "https://cal.com/flowai/erstgespraech",
    website: "https://flowai.studio",
    preferredCta: "Buch dir ein kostenloses 15-Min-Erstgespräch: https://cal.com/flowai/erstgespraech",
    tonality: "professionell",
    formality: "du",
    niche: "KI-Automatisierung",
    noGoWords: ["Spam", "garantiert reich", "passives Einkommen über Nacht"],
    commonReplies: [
      "Wir bauen dir eine Automatisierung, die in 14 Tagen live ist.",
      "Du brauchst keine Technik-Kenntnisse – wir übernehmen das komplett.",
    ],
    isDefault: true,
  },
  {
    name: "Pixelwerk",
    offer: "Conversion-starke Websites & Landingpages",
    audience: "Lokale Unternehmen & Selbstständige ohne professionelle Website",
    priceRange: "1.500 – 4.500 €",
    bookingLink: "https://pixelwerk.de/termin",
    website: "https://pixelwerk.de",
    preferredCta: "Lass uns kurz telefonieren – hier dein Slot: https://pixelwerk.de/termin",
    tonality: "freundlich",
    formality: "sie",
    niche: "Webdesign",
    noGoWords: ["billig", "Schnellschuss"],
    commonReplies: ["Erste Entwürfe gibt es innerhalb einer Woche."],
  },
  {
    name: "Coach Lena",
    offer: "12-Wochen Online-Fitness-Coaching",
    audience: "Berufstätige zwischen 25–45, die abnehmen & fit werden wollen",
    priceRange: "149 €/Monat",
    bookingLink: "https://coachlena.fit/start",
    website: "https://coachlena.fit",
    preferredCta: "Sichere dir dein kostenloses Strategiegespräch: https://coachlena.fit/start",
    tonality: "locker",
    formality: "du",
    niche: "Fitness Coaching",
    noGoWords: ["Wunderdiät", "Crash-Diät"],
    commonReplies: ["Wir starten mit einem Check-in und einem Plan, der zu deinem Alltag passt."],
  },
  {
    name: "Glow Beauty Lounge",
    offer: "Wimpernverlängerung, Microblading & Hautpflege",
    audience: "Frauen, die Wert auf gepflegtes, natürliches Aussehen legen",
    priceRange: "59 – 249 €",
    bookingLink: "https://glow-lounge.de/booking",
    website: "https://glow-lounge.de",
    preferredCta: "Buch dir deinen Wunschtermin online: https://glow-lounge.de/booking",
    tonality: "premium",
    formality: "du",
    niche: "Beauty Studio",
    noGoWords: ["billig"],
    commonReplies: ["Komm gern für ein unverbindliches Beratungsgespräch vorbei."],
  },
  {
    name: "Meister Brandt",
    offer: "Sanitär, Heizung & Badsanierung",
    audience: "Hausbesitzer in der Region mit Sanierungsbedarf",
    priceRange: "Angebot nach Aufmaß",
    bookingLink: "",
    website: "https://meister-brandt.de",
    preferredCta: "Rufen Sie mich an oder schreiben Sie mir Ihre Adresse für ein Aufmaß.",
    tonality: "direkt",
    formality: "sie",
    niche: "Handwerk",
    noGoWords: [],
    commonReplies: ["Wir kommen vorbei, messen auf und Sie bekommen ein Festpreisangebot."],
  },
];

// --- Beispiel-DMs ----------------------------------------------------------
interface DMSeed {
  name: string;
  platform: string;
  message: string;
  inquiryType: string;
  status: string;
  leadScore: number;
  niche: string;
  offer: string;
}

const DMS: DMSeed[] = [
  { name: "Sandra K.", platform: "instagram", message: "Hey! Was kostet euer KI-Setup denn so?", inquiryType: "price", status: "new", leadScore: 72, niche: "KI-Automatisierung", offer: "KI-Automatisierungen" },
  { name: "Marco L.", platform: "linkedin", message: "Spannend! Können Sie mir mehr Infos zu Ihren Automatisierungen schicken?", inquiryType: "info", status: "answered", leadScore: 64, niche: "KI-Automatisierung", offer: "KI-Automatisierungen" },
  { name: "Tom R.", platform: "whatsapp", message: "Ich bin interessiert und will eigentlich direkt starten. Wie läuft das ab?", inquiryType: "interested", status: "meeting", leadScore: 88, niche: "KI-Automatisierung", offer: "KI-Automatisierungen" },
  { name: "Bianca", platform: "instagram", message: "Klingt gut, aber ehrlich gesagt ist mir das zu teuer.", inquiryType: "too_expensive", status: "followup_due", leadScore: 41, niche: "Webdesign", offer: "Website" },
  { name: "Kevin P.", platform: "tiktok", message: "yo brauch ne neue website asap, geht das schnell??", inquiryType: "urgent", status: "new", leadScore: 79, niche: "Webdesign", offer: "Website" },
  { name: "Frau Weber", platform: "linkedin", message: "Können Sie mir bitte ein Angebot für eine neue Firmenwebsite schicken?", inquiryType: "send_offer", status: "answered", leadScore: 76, niche: "Webdesign", offer: "Website" },
  { name: "Jonas", platform: "instagram", message: "Hast du noch einen Termin diese Woche frei?", inquiryType: "appointment", status: "meeting", leadScore: 70, niche: "Fitness Coaching", offer: "Coaching" },
  { name: "Lisa M.", platform: "instagram", message: "Ich überlege noch, melde mich später nochmal 🙏", inquiryType: "later", status: "followup_due", leadScore: 38, niche: "Fitness Coaching", offer: "Coaching" },
  { name: "Anna S.", platform: "snapchat", message: "wieviel kostet das coaching?", inquiryType: "price", status: "new", leadScore: 60, niche: "Fitness Coaching", offer: "Coaching" },
  { name: "Nina", platform: "instagram", message: "Gibst du auch Rabatt, wenn ich gleich 3 Monate buche?", inquiryType: "discount", status: "answered", leadScore: 67, niche: "Fitness Coaching", offer: "Coaching" },
  { name: "Carla", platform: "instagram", message: "Hey, ich hätte Interesse an einer Kooperation – ich habe 40k Follower 😍", inquiryType: "cooperation", status: "new", leadScore: 55, niche: "Beauty Studio", offer: "Beauty" },
  { name: "Melike", platform: "whatsapp", message: "Kann ich morgen einen Termin für Wimpern bekommen?", inquiryType: "appointment", status: "won", leadScore: 90, niche: "Beauty Studio", offer: "Beauty" },
  { name: "Sophie", platform: "instagram", message: "Meine Wimpern sind nach 3 Tagen schon abgefallen, sehr enttäuscht!", inquiryType: "complaint", status: "followup_due", leadScore: 30, niche: "Beauty Studio", offer: "Beauty" },
  { name: "Herr Klein", platform: "facebook", message: "Was würde eine komplette Badsanierung bei mir kosten?", inquiryType: "price", status: "new", leadScore: 74, niche: "Handwerk", offer: "Badsanierung" },
  { name: "Familie Huber", platform: "whatsapp", message: "Wir bräuchten dringend jemanden, unsere Heizung ist ausgefallen!", inquiryType: "urgent", status: "meeting", leadScore: 85, niche: "Handwerk", offer: "Heizung" },
  { name: "Daniel", platform: "twitter", message: "Macht ihr auch reine Beratung oder nur komplette Projekte?", inquiryType: "help", status: "answered", leadScore: 52, niche: "KI-Automatisierung", offer: "Beratung" },
  { name: "Pia", platform: "instagram", message: "Können Sie mir helfen, mehr Anfragen über Instagram zu bekommen?", inquiryType: "help", status: "new", leadScore: 63, niche: "Social Media Marketing", offer: "Marketing" },
  { name: "Robert", platform: "linkedin", message: "Danke für das Gespräch. Ich muss es mir aber nochmal in Ruhe überlegen.", inquiryType: "later", status: "lost", leadScore: 25, niche: "Webdesign", offer: "Website" },
  { name: "Yusuf", platform: "tiktok", message: "interessiert! was muss ich tun?", inquiryType: "interested", status: "answered", leadScore: 81, niche: "Fitness Coaching", offer: "Coaching" },
  { name: "Greta", platform: "instagram", message: "Schick mir mal bitte ein Angebot für ein komplettes Branding 🙂", inquiryType: "send_offer", status: "new", leadScore: 69, niche: "Webdesign", offer: "Branding" },
];

// --- Sales Scripts ---------------------------------------------------------
interface ScriptSeed {
  category: string;
  title: string;
  platform: string;
  tonality: string;
  formality: string;
  content: string;
  tags: string[];
}

const SCRIPTS: ScriptSeed[] = [
  {
    category: "first_reply",
    title: "Erstantwort – freundlich & öffnend",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Hey {Name}, danke für deine Nachricht! 🙌 Klingt, als könnte ich dir gut weiterhelfen. Sag mir kurz, was genau dein Ziel ist, dann zeige ich dir den schnellsten Weg dahin.",
    tags: ["öffner", "erstkontakt"],
  },
  {
    category: "explain_price",
    title: "Preis erklären – Wert vor Zahl",
    platform: "all",
    tonality: "professionell",
    formality: "du",
    content:
      "Gute Frage! Der Preis richtet sich nach dem, was du wirklich brauchst – so zahlst du nichts für Überflüssiges. Für [Leistung] liegst du bei [Preis]. Die meisten holen das über das Ergebnis schnell wieder rein. Magst du mir kurz dein Ziel sagen?",
    tags: ["preis", "value"],
  },
  {
    category: "send_offer",
    title: "Angebot schicken – Eckdaten abfragen",
    platform: "all",
    tonality: "professionell",
    formality: "du",
    content:
      "Sehr gern! Damit das Angebot wirklich passt, brauche ich drei Dinge: 1) dein Ziel, 2) den groben Umfang, 3) deinen Zeitrahmen. Sobald ich das habe, bekommst du zeitnah ein klares, faires Angebot.",
    tags: ["angebot", "qualifizierung"],
  },
  {
    category: "suggest_appointment",
    title: "Termin vorschlagen – niedrige Hürde",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Am schnellsten klären wir das in einem kurzen Call (15 Min, unverbindlich). Pass es dir hier direkt: [Buchungslink] – oder sag mir 2–3 Zeitfenster, die dir passen.",
    tags: ["termin", "call"],
  },
  {
    category: "objection_price",
    title: "Einwand: zu teuer",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Total verständlich. Entscheidend ist, dass sich das für dich rechnet. Statt am Preis zu sparen, schauen wir, was dir das wichtigste Ergebnis wert ist – dann finde ich die passende Lösung in deinem Rahmen.",
    tags: ["einwand", "preis"],
  },
  {
    category: "objection_time",
    title: "Einwand: keine Zeit",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Alles gut, Timing ist wichtig. Soll ich mich in ein paar Tagen kurz melden, damit nichts untergeht? Oder hast du schon einen groben Zeitrahmen im Kopf?",
    tags: ["einwand", "zeit"],
  },
  {
    category: "objection_thinking",
    title: "Einwand: ich überlege noch",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Macht Sinn, das in Ruhe zu überlegen! Damit du gut entscheiden kannst: Was ist gerade deine größte offene Frage? Die beantworte ich dir ehrlich – ganz ohne Druck.",
    tags: ["einwand", "überlegen"],
  },
  {
    category: "follow_up",
    title: "Nachfassen ohne nervig zu wirken",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Hey {Name}, kurzes Update von mir – wollte sichergehen, dass meine Nachricht nicht untergegangen ist 🙂. Falls du noch eine Frage hast, beantworte ich sie gern. Sollen wir die nächsten Schritte angehen?",
    tags: ["follow-up"],
  },
  {
    category: "closing_question",
    title: "Abschlussfrage – sanft zum Ja",
    platform: "all",
    tonality: "direkt",
    formality: "du",
    content:
      "Klingt für mich, als würde das gut passen. Sollen wir es fix machen und ich halte dir den Platz frei? Dann schicke ich dir direkt die nächsten Schritte.",
    tags: ["abschluss", "closing"],
  },
  {
    category: "polite_rejection",
    title: "Absage höflich behandeln",
    platform: "all",
    tonality: "freundlich",
    formality: "du",
    content:
      "Danke für deine ehrliche Rückmeldung – kein Problem! Falls es später wieder Thema wird, melde dich jederzeit. Ich wünsche dir auf jeden Fall viel Erfolg! 🙌",
    tags: ["absage"],
  },
  {
    category: "first_reply",
    title: "Erstantwort – Business / Sie",
    platform: "linkedin",
    tonality: "professionell",
    formality: "sie",
    content:
      "Hallo {Name}, vielen Dank für Ihre Nachricht! Gern unterstütze ich Sie dabei. Damit ich Ihnen gezielt helfe: Was möchten Sie konkret erreichen?",
    tags: ["erstkontakt", "b2b"],
  },
  {
    category: "explain_price",
    title: "Preis erklären – Sie-Form",
    platform: "all",
    tonality: "professionell",
    formality: "sie",
    content:
      "Sehr gern. Der Preis hängt vom Umfang ab – so zahlen Sie nur für das, was wirklich Wirkung bringt. Für [Leistung] bewegen Sie sich bei [Preis]. Welches Ergebnis ist Ihnen am wichtigsten?",
    tags: ["preis", "b2b"],
  },
];

// --- Mini-Reply-Builder (für Demo-Antworten, ohne externe Logik) -----------
function shortReply(name: string, offer: string): string {
  return `Hey ${name}, danke für deine Nachricht! 🙌 ${offer} passt gut zu dem, was du suchst. Sag mir kurz dein Ziel, dann zeige ich dir den schnellsten Weg dahin.`;
}
function detailedReply(name: string, offer: string): string {
  return `Hey ${name},\n\nfreut mich, dass dich ${offer} interessiert! Damit ich dir keine Standardantwort gebe, sondern wirklich weiterhelfe: Was möchtest du erreichen und bis wann? Dann schlage ich dir die besten nächsten Schritte vor – unkompliziert und ehrlich.`;
}
function followupReply(name: string): string {
  return `Hey ${name}, kurzes Update – wollte nur sichergehen, dass meine Nachricht nicht untergegangen ist 🙂. Falls du noch eine Frage hast, beantworte ich sie dir gern. Sollen wir weitermachen?`;
}

function daysFromNow(days: number): Date {
  const d = new Date();
  d.setHours(10, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

export interface SeedResult {
  profiles: number;
  conversations: number;
  messages: number;
  replies: number;
  leads: number;
  followUps: number;
  scripts: number;
}

/**
 * Legt Demo-Daten an. Idempotent: bestehende Demo-Daten des Demo-Nutzers
 * werden zuerst entfernt und dann neu erzeugt.
 */
export async function seedDatabase(prisma: PrismaClient): Promise<SeedResult> {
  // Demo-Nutzer sicherstellen
  const user = await prisma.user.upsert({
    where: { email: DEMO_EMAIL },
    update: { name: "Demo Creator", role: "admin", plan: "pro" },
    create: { email: DEMO_EMAIL, name: "Demo Creator", role: "admin", plan: "pro" },
  });

  // Subscription sicherstellen
  await prisma.subscription.upsert({
    where: { userId: user.id },
    update: { plan: "pro", status: "active", usageLimit: 300 },
    create: {
      userId: user.id,
      plan: "pro",
      status: "active",
      usageCount: 42,
      usageLimit: 300,
      usageResetAt: daysFromNow(30),
    },
  });

  // Bestehende Demo-Daten des Nutzers entfernen (Reihenfolge wegen Relationen)
  await prisma.followUp.deleteMany({ where: { userId: user.id } });
  await prisma.generatedReply.deleteMany({ where: { userId: user.id } });
  await prisma.lead.deleteMany({ where: { userId: user.id } });
  await prisma.dMMessage.deleteMany({ where: { conversation: { userId: user.id } } });
  await prisma.dMConversation.deleteMany({ where: { userId: user.id } });
  await prisma.offerProfile.deleteMany({ where: { userId: user.id } });

  // Profile
  let profileCount = 0;
  for (const p of PROFILES) {
    await prisma.offerProfile.create({
      data: {
        userId: user.id,
        name: p.name,
        offer: p.offer,
        audience: p.audience,
        priceRange: p.priceRange,
        bookingLink: p.bookingLink || null,
        website: p.website || null,
        preferredCta: p.preferredCta,
        tonality: p.tonality,
        formality: p.formality,
        niche: p.niche,
        noGoWords: JSON.stringify(p.noGoWords),
        commonReplies: JSON.stringify(p.commonReplies),
        isDefault: !!p.isDefault,
      },
    });
    profileCount++;
  }

  // Gespräche + Nachrichten + Antworten + Leads
  let convCount = 0;
  let msgCount = 0;
  let replyCount = 0;
  let leadCount = 0;
  const leadIds: { id: string; status: string }[] = [];

  DMS.forEach(() => {});
  for (let i = 0; i < DMS.length; i++) {
    const dm = DMS[i];
    const conv = await prisma.dMConversation.create({
      data: {
        userId: user.id,
        platform: dm.platform,
        contactName: dm.name,
        niche: dm.niche,
        goal: "sale",
        tonality: "freundlich",
        formality: "du",
        messages: { create: { role: "incoming", content: dm.message } },
      },
    });
    convCount++;
    msgCount++;

    // 2–3 Antworten je Gespräch (~50 gesamt)
    const replies = [
      { variantType: "short", content: shortReply(dm.name, dm.offer) },
      { variantType: "detailed", content: detailedReply(dm.name, dm.offer) },
    ];
    if (i % 2 === 0) {
      replies.push({ variantType: "followup_3", content: followupReply(dm.name) });
    }
    for (const r of replies) {
      await prisma.generatedReply.create({
        data: {
          userId: user.id,
          conversationId: conv.id,
          platform: dm.platform,
          inquiryType: dm.inquiryType,
          variantType: r.variantType,
          content: r.content,
          provider: "template",
        },
      });
      replyCount++;
    }

    const lead = await prisma.lead.create({
      data: {
        userId: user.id,
        conversationId: conv.id,
        name: dm.name,
        platform: dm.platform,
        message: dm.message,
        status: dm.status,
        inquiryType: dm.inquiryType,
        leadScore: dm.leadScore,
        nextAction:
          dm.status === "new"
            ? "Erstantwort senden"
            : dm.status === "followup_due"
              ? "Follow-up senden"
              : dm.status === "meeting"
                ? "Termin vorbereiten"
                : "—",
        followUpDate: dm.status === "followup_due" ? daysFromNow(i % 3 === 0 ? -1 : 1) : null,
      },
    });
    leadCount++;
    leadIds.push({ id: lead.id, status: dm.status });
  }

  // 10 Follow-ups (gemischt: überfällig, heute, zukünftig)
  const stages = ["day1", "day3", "day7"];
  const offsets = [-2, -1, 0, 0, 1, 2, 3, 5, 7, 1];
  let followUpCount = 0;
  for (let i = 0; i < 10 && i < leadIds.length; i++) {
    await prisma.followUp.create({
      data: {
        userId: user.id,
        leadId: leadIds[i].id,
        dueDate: daysFromNow(offsets[i]),
        stage: stages[i % stages.length],
        status: "pending",
        message: followupReply(DMS[i].name),
      },
    });
    followUpCount++;
  }

  // Scripts (global) – nur neu anlegen, wenn noch keine Systemskripte existieren
  let scriptCount = await prisma.scriptTemplate.count({ where: { isSystem: true } });
  if (scriptCount === 0) {
    for (const s of SCRIPTS) {
      await prisma.scriptTemplate.create({
        data: {
          category: s.category,
          title: s.title,
          platform: s.platform,
          tonality: s.tonality,
          formality: s.formality,
          content: s.content,
          tags: JSON.stringify(s.tags),
          isSystem: true,
        },
      });
      scriptCount++;
    }
  }

  return {
    profiles: profileCount,
    conversations: convCount,
    messages: msgCount,
    replies: replyCount,
    leads: leadCount,
    followUps: followUpCount,
    scripts: scriptCount,
  };
}
