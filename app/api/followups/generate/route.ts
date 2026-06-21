import { fail, ok, parseBody } from "@/lib/api";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { followupText, type FollowupStage } from "@/lib/dm/followupGenerator";
import { buildContext } from "@/lib/contextBuilder";
import { z } from "zod";
import type { Platform } from "@/lib/dm/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  leadId: z.string().min(1),
  stage: z.enum(["day1", "day3", "day7"]).default("day3"),
});

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const user = await getCurrentUser();
  const lead = await prisma.lead.findFirst({ where: { id: data.leadId, userId: user.id } });
  if (!lead) return fail("Lead nicht gefunden.", 404);

  const profile = await prisma.offerProfile.findFirst({
    where: { userId: user.id, isDefault: true },
  });

  const context = buildContext(
    {
      message: lead.message ?? "",
      platform: lead.platform as Platform,
      goal: "sale",
      tonality: "freundlich",
      formality: "du",
      contactName: lead.name,
    },
    profile,
  );

  const message = followupText(data.stage as FollowupStage, context);
  return ok({ message, stage: data.stage });
}
