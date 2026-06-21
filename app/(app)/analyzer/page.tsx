import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { PageHeader } from "@/components/app/PageHeader";
import { AnalyzerWorkbench } from "@/components/analyzer/AnalyzerWorkbench";

export const dynamic = "force-dynamic";

export default async function AnalyzerPage({
  searchParams,
}: {
  searchParams: Promise<{ example?: string }>;
}) {
  const { example } = await searchParams;
  const user = await getCurrentUser();
  const profilesRaw = await prisma.offerProfile.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
  });

  const profiles = profilesRaw.map((p) => ({
    id: p.id,
    name: p.name,
    offer: p.offer,
    priceRange: p.priceRange,
    tonality: p.tonality,
    formality: p.formality,
    niche: p.niche,
  }));

  return (
    <div>
      <PageHeader
        title="DM Analyzer"
        subtitle="Füge eine Nachricht ein – erhalte Analyse, Lead Score und 8 fertige Antwortvarianten."
      />
      <AnalyzerWorkbench profiles={profiles} initialMessage={example ?? ""} />
    </div>
  );
}
