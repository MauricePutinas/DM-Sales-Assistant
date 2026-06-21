import { fail, ok, parseBody } from "@/lib/api";
import { profileSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { toJsonArray } from "@/lib/format";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const { data, error } = await parseBody(req, profileSchema.partial());
  if (error) return error;

  const user = await getCurrentUser();
  const existing = await prisma.offerProfile.findFirst({ where: { id, userId: user.id } });
  if (!existing) return fail("Profil nicht gefunden.", 404);

  if (data.isDefault) {
    await prisma.offerProfile.updateMany({
      where: { userId: user.id, isDefault: true, NOT: { id } },
      data: { isDefault: false },
    });
  }

  const profile = await prisma.offerProfile.update({
    where: { id },
    data: {
      name: data.name,
      offer: data.offer,
      audience: data.audience,
      priceRange: data.priceRange,
      bookingLink: data.bookingLink,
      website: data.website,
      preferredCta: data.preferredCta,
      tonality: data.tonality,
      formality: data.formality,
      niche: data.niche,
      ...(data.noGoWords !== undefined ? { noGoWords: toJsonArray(data.noGoWords) } : {}),
      ...(data.commonReplies !== undefined ? { commonReplies: toJsonArray(data.commonReplies) } : {}),
      ...(data.isDefault !== undefined ? { isDefault: data.isDefault } : {}),
    },
  });
  return ok({ profile });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getCurrentUser();
  const existing = await prisma.offerProfile.findFirst({ where: { id, userId: user.id } });
  if (!existing) return fail("Profil nicht gefunden.", 404);
  await prisma.offerProfile.delete({ where: { id } });
  return ok({ success: true });
}
