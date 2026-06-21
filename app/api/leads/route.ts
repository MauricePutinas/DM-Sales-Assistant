import { fail, ok, parseBody } from "@/lib/api";
import { leadCreateSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { parseDateInput } from "@/lib/dateInput";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");

  const leads = await prisma.lead.findMany({
    where: { userId: user.id, ...(status ? { status } : {}) },
    orderBy: { createdAt: "desc" },
  });
  return ok({ leads });
}

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, leadCreateSchema);
  if (error) return error;

  try {
    const user = await getCurrentUser();
    const followUpDate = parseDateInput(data.followUpDate);

    const lead = await prisma.lead.create({
      data: {
        userId: user.id,
        name: data.name,
        platform: data.platform,
        message: data.message,
        status: data.status,
        inquiryType: data.inquiryType,
        leadScore: data.leadScore,
        notes: data.notes,
        nextAction: data.nextAction,
        followUpDate,
      },
    });

    if (followUpDate) {
      await prisma.followUp.create({
        data: { userId: user.id, leadId: lead.id, dueDate: followUpDate, status: "pending" },
      });
    }

    return ok({ lead }, { status: 201 });
  } catch (e) {
    console.error("lead create error", e);
    return fail("Lead konnte nicht erstellt werden.", 500);
  }
}
