// Lemon Squeezy Webhook (vorbereitet).
// Verifiziert die Signatur und verarbeitet Abo-/Bestell-Events.
// Hinweis: Im MVP findet keine echte Zahlung statt – diese Route zeigt die
// vollständige, sichere Struktur für die spätere Aktivierung.

import crypto from "crypto";
import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { getReplyLimit, type PlanId } from "@/lib/lemonsqueezy";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function verifySignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const hmac = crypto.createHmac("sha256", secret);
  const digest = hmac.update(rawBody, "utf8").digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(digest, "hex"), Buffer.from(signature, "hex"));
  } catch {
    return false;
  }
}

// Beispielhafte Zuordnung Variant-ID -> Plan (später anpassen).
function planFromVariant(variantId: string | undefined): PlanId | null {
  const map: Record<string, PlanId> = {
    [process.env.LEMON_SQUEEZY_LITE_VARIANT_ID ?? "_lite"]: "lite",
    [process.env.LEMON_SQUEEZY_PRO_VARIANT_ID ?? "_pro"]: "pro",
    [process.env.LEMON_SQUEEZY_BUSINESS_VARIANT_ID ?? "_business"]: "business",
    [process.env.LEMON_SQUEEZY_AGENCY_VARIANT_ID ?? "_agency"]: "agency",
  };
  return variantId ? (map[variantId] ?? null) : null;
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const secret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET;
  const signature = req.headers.get("x-signature");

  // Signaturprüfung (nur wenn ein Secret konfiguriert ist)
  if (secret) {
    if (!verifySignature(rawBody, signature, secret)) {
      return fail("Ungültige Signatur.", 401);
    }
  } else {
    console.warn("[lemon-squeezy] Kein Webhook-Secret gesetzt – Signatur wird nicht geprüft.");
  }

  let payload: any;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return fail("Ungültiger JSON-Body.", 400);
  }

  const eventName: string | undefined = payload?.meta?.event_name;
  const customData = payload?.meta?.custom_data ?? {};
  const attributes = payload?.data?.attributes ?? {};
  const userEmail: string | undefined = customData.user_email || attributes.user_email;
  const variantId: string | undefined = attributes.variant_id?.toString();

  console.log("[lemon-squeezy] Event empfangen:", eventName);

  try {
    if (!userEmail) {
      // Ohne Zuordnung nur bestätigen (z.B. Test-Ping)
      return ok({ received: true, note: "Keine user_email im Payload – nichts zu tun." });
    }

    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      return ok({ received: true, note: "Nutzer nicht gefunden." });
    }

    const plan = planFromVariant(variantId);

    switch (eventName) {
      case "order_created": {
        // Einmalkauf (z.B. Lite Lifetime) -> License anlegen
        const key = `LIFE-${crypto.randomBytes(8).toString("hex").toUpperCase()}`;
        await prisma.license.create({
          data: {
            userId: user.id,
            key,
            plan: plan ?? "lite",
            status: "active",
            activatedAt: new Date(),
          },
        });
        if (plan) await applyPlan(user.id, plan);
        break;
      }
      case "subscription_created":
      case "subscription_updated":
      case "subscription_resumed": {
        if (plan) await applyPlan(user.id, plan, attributes.renews_at);
        break;
      }
      case "subscription_cancelled":
      case "subscription_expired": {
        await prisma.subscription.updateMany({
          where: { userId: user.id },
          data: { status: "cancelled" },
        });
        break;
      }
      default:
        break;
    }

    return ok({ received: true, event: eventName });
  } catch (e) {
    console.error("[lemon-squeezy] Verarbeitung fehlgeschlagen:", e);
    return fail("Webhook-Verarbeitung fehlgeschlagen.", 500);
  }
}

async function applyPlan(userId: string, plan: PlanId, renewsAt?: string) {
  await prisma.user.update({ where: { id: userId }, data: { plan } });
  await prisma.subscription.upsert({
    where: { userId },
    update: {
      plan,
      status: "active",
      usageLimit: getReplyLimit(plan),
      renewsAt: renewsAt ? new Date(renewsAt) : undefined,
    },
    create: {
      userId,
      plan,
      status: "active",
      usageLimit: getReplyLimit(plan),
      renewsAt: renewsAt ? new Date(renewsAt) : undefined,
    },
  });
}
