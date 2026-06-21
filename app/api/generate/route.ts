import { fail, ok, parseBody } from "@/lib/api";
import { generateSchema } from "@/lib/validation";
import { getProvider } from "@/lib/ai/provider";
import { buildContext } from "@/lib/contextBuilder";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { consumeUsage } from "@/lib/usage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, generateSchema);
  if (error) return error;

  try {
    const user = await getCurrentUser();

    // Usage-Limit prüfen & verbrauchen
    const usage = await consumeUsage(user.id);
    if (!usage.allowed) {
      return fail(
        "Antwort-Limit für diesen Monat erreicht. Upgrade deinen Plan für mehr Antworten.",
        429,
        { usage: usage.status, limitReached: true },
      );
    }

    // Optionales Angebotsprofil laden.
    // Das Standardprofil wird nur automatisch genutzt, wenn der Nutzer weder
    // ein Profil ausgewählt noch ein eigenes Angebot eingegeben hat – sonst
    // würden Profil-Daten (z.B. CTA/Link) ungewollt einfließen.
    let profile = null;
    if (data.profileId) {
      profile = await prisma.offerProfile.findFirst({
        where: { id: data.profileId, userId: user.id },
      });
    }
    if (!profile && !data.profileId && !data.offer) {
      profile = await prisma.offerProfile.findFirst({
        where: { userId: user.id, isDefault: true },
      });
    }

    const context = buildContext(data, profile);
    const provider = getProvider();
    const result = await provider.generate({ message: data.message, context });

    // Gespräch + Nachricht + generierte Antworten persistieren
    const conversation = await prisma.dMConversation.create({
      data: {
        userId: user.id,
        platform: context.platform,
        contactName: context.contactName,
        niche: context.niche,
        goal: context.goal,
        tonality: context.tonality,
        formality: context.formality,
        messages: {
          create: { role: "incoming", content: data.message },
        },
        replies: {
          create: result.variants.map((v) => ({
            userId: user.id,
            platform: context.platform,
            inquiryType: result.classification.inquiryType,
            variantType: v.type,
            content: v.content,
            provider: provider.name,
          })),
        },
      },
    });

    // Optional: direkt als Lead speichern
    let leadId: string | null = null;
    if (data.saveAsLead) {
      const lead = await prisma.lead.create({
        data: {
          userId: user.id,
          conversationId: conversation.id,
          name: context.contactName || "Neuer Lead",
          platform: context.platform,
          message: data.message,
          status: "new",
          inquiryType: result.classification.inquiryType,
          leadScore: result.leadScore.score,
          nextAction: "Antwort senden",
        },
      });
      leadId = lead.id;
    }

    return ok({
      ...result,
      provider: provider.name,
      conversationId: conversation.id,
      leadId,
      usage: usage.status,
    });
  } catch (e) {
    console.error("generate error", e);
    return fail("Generierung fehlgeschlagen.", 500);
  }
}
