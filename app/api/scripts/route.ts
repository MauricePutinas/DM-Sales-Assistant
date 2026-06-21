import { fail, ok, parseBody } from "@/lib/api";
import { scriptCreateSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { toJsonArray } from "@/lib/format";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const scripts = await prisma.scriptTemplate.findMany({
    where: { ...(category ? { category } : {}) },
    orderBy: [{ category: "asc" }, { title: "asc" }],
  });
  return ok({ scripts });
}

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, scriptCreateSchema);
  if (error) return error;

  try {
    const script = await prisma.scriptTemplate.create({
      data: {
        category: data.category,
        title: data.title,
        platform: data.platform,
        tonality: data.tonality,
        formality: data.formality,
        content: data.content,
        tags: toJsonArray(data.tags),
        isSystem: false,
      },
    });
    return ok({ script }, { status: 201 });
  } catch (e) {
    console.error("script create error", e);
    return fail("Skript konnte nicht erstellt werden.", 500);
  }
}
