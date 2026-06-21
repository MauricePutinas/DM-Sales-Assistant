import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/app/PageHeader";
import { ScriptLibrary, type ScriptRow } from "@/components/scripts/ScriptLibrary";

export const dynamic = "force-dynamic";

export default async function ScriptsPage() {
  const scripts = await prisma.scriptTemplate.findMany({
    orderBy: [{ category: "asc" }, { title: "asc" }],
  });

  const rows: ScriptRow[] = scripts.map((s) => ({
    id: s.id,
    category: s.category,
    title: s.title,
    platform: s.platform,
    tonality: s.tonality,
    formality: s.formality,
    content: s.content,
    isSystem: s.isSystem,
  }));

  return (
    <div>
      <PageHeader
        title="Sales Script Library"
        subtitle="Bewährte Vorlagen für jede Situation – kopieren, anpassen, abschließen."
      />
      <ScriptLibrary initial={rows} />
    </div>
  );
}
