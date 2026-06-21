import { fail, ok, parseBody } from "@/lib/api";
import { profileSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { toJsonArray } from "@/lib/format";
import { getPlan, isUnlimited } from "@/lib/lemonsqueezy";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  const profiles = await prisma.offerProfile.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
  });
  return ok({ profiles });
}

export async function POST(req: Request) {
  const { data, error } = await parseBody(req, profileSchema);
  if (error) return error;

  const user = await getCurrentUser();

  // Profil-Limit gemäß Plan prüfen
  const plan = getPlan(user.plan);
  const count = await prisma.offerProfile.count({ where: { userId: user.id } });
  if (!isUnlimited(plan.profileLimit) && count >= plan.profileLimit) {
    return fail(
      `Dein Plan erlaubt max. ${plan.profileLimit} Angebotsprofil(e). Upgrade für mehr.`,
      429,
      { limitReached: true },
    );
  }

  const makeDefault = data.isDefault || count === 0;
  if (makeDefault) {
    await prisma.offerProfile.updateMany({
      where: { userId: user.id, isDefault: true },
      data: { isDefault: false },
    });
  }

  const profile = await prisma.offerProfile.create({
    data: {
      userId: user.id,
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
      noGoWords: toJsonArray(data.noGoWords),
      commonReplies: toJsonArray(data.commonReplies),
      isDefault: makeDefault,
    },
  });
  return ok({ profile }, { status: 201 });
}
