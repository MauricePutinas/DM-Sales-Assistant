import { fail, ok, parseBody } from "@/lib/api";
import { followUpCreateSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { parseDateInput } from "@/lib/dateInput";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  const { searchParams } = new URL(req.url);
  const due = searchParams.get("due");

  const followUps = await prisma.followUp.findMany({
    where: {
      userId: user.id,
      status: "pending",
      ...(due === "true" ? { dueDate: { lte: new Date() } } : {}),
    },
    include: { lead: true },
    orderBy: { dueDate: "asc" },
  });
  return ok({ followUps });
}

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, followUpCreateSchema);
  if (error) return error;

  const user = await getCurrentUser();
  const lead = await prisma.lead.findFirst({ where: { id: data.leadId, userId: user.id } });
  if (!lead) return fail("Lead nicht gefunden.", 404);

  const dueDate = parseDateInput(data.dueDate);
  if (!dueDate) return fail("Ungültiges Datum.", 422);

  const followUp = await prisma.followUp.create({
    data: {
      userId: user.id,
      leadId: data.leadId,
      dueDate,
      stage: data.stage,
      message: data.message,
      status: "pending",
    },
  });
  return ok({ followUp }, { status: 201 });
}
