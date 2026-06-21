import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { PageHeader } from "@/components/app/PageHeader";
import { FollowupCenter, type FollowUpRow } from "@/components/followups/FollowupCenter";

export const dynamic = "force-dynamic";

export default async function FollowupsPage() {
  const user = await getCurrentUser();
  const now = new Date();
  const followUps = await prisma.followUp.findMany({
    where: { userId: user.id, status: "pending" },
    include: { lead: true },
    orderBy: { dueDate: "asc" },
  });

  const rows: FollowUpRow[] = followUps.map((f) => ({
    id: f.id,
    leadId: f.leadId,
    leadName: f.lead.name,
    platform: f.lead.platform,
    dueDate: f.dueDate.toISOString(),
    stage: f.stage,
    message: f.message,
    overdue: f.dueDate <= now,
  }));

  const dueCount = rows.filter((r) => r.overdue).length;

  return (
    <div>
      <PageHeader
        title="Follow-up Center"
        subtitle={
          dueCount > 0
            ? `${dueCount} Follow-up(s) sind jetzt fällig – Zeit zum Nachfassen.`
            : "Behalte den Überblick über alle anstehenden Follow-ups."
        }
      />
      <FollowupCenter initial={rows} />
    </div>
  );
}
