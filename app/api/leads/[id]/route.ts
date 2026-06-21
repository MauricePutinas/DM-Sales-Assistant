import { fail, ok, parseBody } from "@/lib/api";
import { leadUpdateSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { parseDateInput } from "@/lib/dateInput";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const { data, error } = await parseBody(req, leadUpdateSchema);
  if (error) return error;

  const user = await getCurrentUser();
  const existing = await prisma.lead.findFirst({ where: { id, userId: user.id } });
  if (!existing) return fail("Lead nicht gefunden.", 404);

  const followUpDate =
    data.followUpDate === undefined ? undefined : parseDateInput(data.followUpDate);

  try {
    const lead = await prisma.lead.update({
      where: { id },
      data: {
        name: data.name,
        platform: data.platform,
        message: data.message,
        status: data.status,
        inquiryType: data.inquiryType,
        leadScore: data.leadScore,
        notes: data.notes,
        nextAction: data.nextAction,
        ...(followUpDate !== undefined ? { followUpDate } : {}),
      },
    });

    if (followUpDate) {
      const pending = await prisma.followUp.findFirst({
        where: { leadId: id, status: "pending" },
      });
      if (pending) {
        await prisma.followUp.update({ where: { id: pending.id }, data: { dueDate: followUpDate } });
      } else {
        await prisma.followUp.create({
          data: { userId: user.id, leadId: id, dueDate: followUpDate, status: "pending" },
        });
      }
    }

    return ok({ lead });
  } catch (e) {
    console.error("lead update error", e);
    return fail("Lead konnte nicht aktualisiert werden.", 500);
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getCurrentUser();
  const existing = await prisma.lead.findFirst({ where: { id, userId: user.id } });
  if (!existing) return fail("Lead nicht gefunden.", 404);

  await prisma.lead.delete({ where: { id } });
  return ok({ success: true });
}
