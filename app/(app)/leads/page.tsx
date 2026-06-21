import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { PageHeader } from "@/components/app/PageHeader";
import { LeadsBoard, type LeadRow } from "@/components/leads/LeadsBoard";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const user = await getCurrentUser();
  const leads = await prisma.lead.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  const rows: LeadRow[] = leads.map((l) => ({
    id: l.id,
    name: l.name,
    platform: l.platform,
    message: l.message,
    status: l.status,
    inquiryType: l.inquiryType,
    leadScore: l.leadScore,
    notes: l.notes,
    nextAction: l.nextAction,
    followUpDate: l.followUpDate ? l.followUpDate.toISOString() : null,
    createdAt: l.createdAt.toISOString(),
  }));

  return (
    <div>
      <PageHeader
        title="Lead Pipeline"
        subtitle="Alle Interessenten an einem Ort – Status, Score, Notizen & nächste Aktion."
      />
      <LeadsBoard initialLeads={rows} />
    </div>
  );
}
