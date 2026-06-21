import { fail, ok, parseBody } from "@/lib/api";
import { followUpUpdateSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { parseDateInput } from "@/lib/dateInput";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const { data, error } = await parseBody(req, followUpUpdateSchema);
  if (error) return error;

  const user = await getCurrentUser();
  const existing = await prisma.followUp.findFirst({ where: { id, userId: user.id } });
  if (!existing) return fail("Follow-up nicht gefunden.", 404);

  const dueDate = data.dueDate === undefined ? undefined : parseDateInput(data.dueDate);

  const followUp = await prisma.followUp.update({
    where: { id },
    data: {
      status: data.status,
      message: data.message,
      ...(dueDate !== undefined ? { dueDate: dueDate ?? existing.dueDate } : {}),
    },
  });

  // Wenn als erledigt markiert: Lead-Status anpassen
  if (data.status === "done") {
    await prisma.lead.update({
      where: { id: existing.leadId },
      data: { status: "answered" },
    });
  }

  return ok({ followUp });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getCurrentUser();
  const existing = await prisma.followUp.findFirst({ where: { id, userId: user.id } });
  if (!existing) return fail("Follow-up nicht gefunden.", 404);
  await prisma.followUp.delete({ where: { id } });
  return ok({ success: true });
}
