import { fail } from "@/lib/api";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import {
  conversationToJson,
  followupsToCsv,
  leadsToCsv,
  repliesToMarkdown,
} from "@/lib/export";
import { INQUIRY_LABELS, VARIANT_LABELS } from "@/lib/constants";
import type { InquiryType, ReplyVariant, VariantType } from "@/lib/dm/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fileResponse(content: string, filename: string, mime: string) {
  return new Response(content, {
    headers: {
      "Content-Type": `${mime}; charset=utf-8`,
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(req: Request) {
  const user = await getCurrentUser();
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  const stamp = new Date().toISOString().slice(0, 10);

  try {
    if (type === "leads_csv") {
      const leads = await prisma.lead.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
      });
      const csv = leadsToCsv(leads);
      await logExport(user.id, "leads_csv", "csv", leads.length);
      return fileResponse(csv, `leads-${stamp}.csv`, "text/csv");
    }

    if (type === "followups_csv") {
      const followUps = await prisma.followUp.findMany({
        where: { userId: user.id, status: "pending" },
        include: { lead: true },
        orderBy: { dueDate: "asc" },
      });
      const csv = followupsToCsv(
        followUps.map((f) => ({
          leadName: f.lead.name,
          platform: f.lead.platform,
          dueDate: f.dueDate,
          status: f.status,
          stage: f.stage,
          message: f.message,
        })),
      );
      await logExport(user.id, "followups_csv", "csv", followUps.length);
      return fileResponse(csv, `followups-${stamp}.csv`, "text/csv");
    }

    if (type === "conversation_json") {
      if (!id) return fail("conversationId (id) fehlt.", 400);
      const conv = await prisma.dMConversation.findFirst({
        where: { id, userId: user.id },
        include: { messages: true, replies: true, lead: true },
      });
      if (!conv) return fail("Gespräch nicht gefunden.", 404);
      const json = conversationToJson({
        platform: conv.platform,
        contactName: conv.contactName,
        niche: conv.niche,
        goal: conv.goal,
        messages: conv.messages.map((m) => ({
          role: m.role,
          content: m.content,
          createdAt: m.createdAt,
        })),
        replies: conv.replies.map((r) => ({ variantType: r.variantType, content: r.content })),
      });
      await logExport(user.id, "conversation_json", "json", conv.replies.length);
      return fileResponse(json, `gespraech-${id.slice(0, 6)}-${stamp}.json`, "application/json");
    }

    if (type === "replies_md") {
      if (!id) return fail("conversationId (id) fehlt.", 400);
      const conv = await prisma.dMConversation.findFirst({
        where: { id, userId: user.id },
        include: { messages: true, replies: true },
      });
      if (!conv) return fail("Gespräch nicht gefunden.", 404);
      const variants: ReplyVariant[] = conv.replies.map((r) => {
        const label = VARIANT_LABELS[r.variantType as VariantType];
        return {
          type: r.variantType as VariantType,
          title: label?.title ?? r.variantType,
          description: label?.description ?? "",
          content: r.content,
        };
      });
      const incoming = conv.messages.find((m) => m.role === "incoming");
      const firstReply = conv.replies[0];
      const md = repliesToMarkdown(variants, {
        platform: conv.platform,
        contactName: conv.contactName ?? undefined,
        inquiryLabel: firstReply
          ? (INQUIRY_LABELS[firstReply.inquiryType as InquiryType] ?? firstReply.inquiryType)
          : undefined,
        message: incoming?.content,
      });
      await logExport(user.id, "replies_md", "md", variants.length);
      return fileResponse(md, `antworten-${id.slice(0, 6)}-${stamp}.md`, "text/markdown");
    }

    return fail("Unbekannter Export-Typ.", 400);
  } catch (e) {
    console.error("export error", e);
    return fail("Export fehlgeschlagen.", 500);
  }
}

async function logExport(userId: string, type: string, format: string, count: number) {
  try {
    await prisma.exportLog.create({ data: { userId, type, format, count } });
  } catch {
    // Logging darf den Export nicht blockieren
  }
}
