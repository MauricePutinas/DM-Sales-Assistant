// Usage-Limits: prüft & verbraucht das Antwort-Kontingent eines Nutzers.

import { prisma } from "@/lib/db";
import { getReplyLimit, isUnlimited } from "@/lib/lemonsqueezy";

export interface UsageStatus {
  used: number;
  limit: number;
  unlimited: boolean;
  remaining: number;
  resetAt: Date | null;
}

async function ensureSubscription(userId: string) {
  let sub = await prisma.subscription.findUnique({ where: { userId } });
  if (!sub) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    sub = await prisma.subscription.create({
      data: {
        userId,
        plan: user?.plan ?? "free",
        status: "active",
        usageLimit: getReplyLimit(user?.plan ?? "free"),
        usageResetAt: nextMonth(),
      },
    });
  }
  // Monatlichen Reset durchführen, falls fällig
  if (sub.usageResetAt && sub.usageResetAt < new Date()) {
    sub = await prisma.subscription.update({
      where: { userId },
      data: { usageCount: 0, usageResetAt: nextMonth() },
    });
  }
  return sub;
}

function nextMonth(): Date {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  return d;
}

export async function getUsage(userId: string): Promise<UsageStatus> {
  const sub = await ensureSubscription(userId);
  const limit = sub.usageLimit;
  const unlimited = isUnlimited(limit);
  return {
    used: sub.usageCount,
    limit,
    unlimited,
    remaining: unlimited ? Infinity : Math.max(0, limit - sub.usageCount),
    resetAt: sub.usageResetAt,
  };
}

/**
 * Prüft das Limit und verbraucht – falls erlaubt – eine Einheit.
 * Gibt zurück, ob die Aktion erlaubt war.
 */
export async function consumeUsage(
  userId: string,
): Promise<{ allowed: boolean; status: UsageStatus }> {
  const sub = await ensureSubscription(userId);
  const unlimited = isUnlimited(sub.usageLimit);

  if (!unlimited && sub.usageCount >= sub.usageLimit) {
    return {
      allowed: false,
      status: {
        used: sub.usageCount,
        limit: sub.usageLimit,
        unlimited,
        remaining: 0,
        resetAt: sub.usageResetAt,
      },
    };
  }

  const updated = await prisma.subscription.update({
    where: { userId },
    data: { usageCount: { increment: 1 } },
  });

  return {
    allowed: true,
    status: {
      used: updated.usageCount,
      limit: updated.usageLimit,
      unlimited,
      remaining: unlimited ? Infinity : Math.max(0, updated.usageLimit - updated.usageCount),
      resetAt: updated.usageResetAt,
    },
  };
}
