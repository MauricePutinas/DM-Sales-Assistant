import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/user";
import { PageHeader } from "@/components/app/PageHeader";
import { ProfileManager, type ProfileItem } from "@/components/profile/ProfileManager";
import { parseJsonArray } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  const profiles = await prisma.offerProfile.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
  });

  const items: ProfileItem[] = profiles.map((p) => ({
    id: p.id,
    name: p.name,
    offer: p.offer,
    audience: p.audience,
    priceRange: p.priceRange,
    bookingLink: p.bookingLink,
    website: p.website,
    preferredCta: p.preferredCta,
    tonality: p.tonality,
    formality: p.formality,
    niche: p.niche,
    noGoWords: parseJsonArray(p.noGoWords),
    commonReplies: parseJsonArray(p.commonReplies),
    isDefault: p.isDefault,
  }));

  return (
    <div>
      <PageHeader
        title="Angebotsprofil"
        subtitle="Hinterlege dein Angebot einmal – alle Antworten nutzen es automatisch."
      />
      <ProfileManager initial={items} />
    </div>
  );
}
