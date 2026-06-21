// Aktueller Nutzer.
// Im MVP gibt es keine echte Authentifizierung – die App arbeitet mit einem
// festen Demo-Nutzer. Die Funktion legt ihn (inkl. Subscription) bei Bedarf an.

import { prisma } from "@/lib/db";
import { getReplyLimit } from "@/lib/lemonsqueezy";
import type { Subscription, User } from "@prisma/client";

export const DEMO_EMAIL = "demo@dmsales.app";

export type UserWithSub = User & { subscription: Subscription | null };

export async function getCurrentUser(): Promise<UserWithSub> {
  let user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    include: { subscription: true },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: DEMO_EMAIL,
        name: "Demo Creator",
        role: "admin",
        plan: "pro",
      },
      include: { subscription: true },
    });
  }

  if (!user.subscription) {
    const sub = await prisma.subscription.create({
      data: {
        userId: user.id,
        plan: user.plan,
        status: "active",
        usageLimit: getReplyLimit(user.plan),
        usageResetAt: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      },
    });
    user = { ...user, subscription: sub };
  }

  return user;
}

export async function getCurrentUserId(): Promise<string> {
  const user = await getCurrentUser();
  return user.id;
}
