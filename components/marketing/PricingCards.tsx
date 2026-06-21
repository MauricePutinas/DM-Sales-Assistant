import Link from "next/link";
import { PLANS, PLAN_ORDER, getCheckoutUrl } from "@/lib/lemonsqueezy";
import { buttonStyles } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { IconCheck } from "@/components/icons";
import { cn } from "@/lib/format";

export function PricingCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {PLAN_ORDER.map((id) => {
        const plan = PLANS[id];
        const checkoutUrl = getCheckoutUrl(id);
        const href = checkoutUrl || "/dashboard";
        const external = Boolean(checkoutUrl);
        return (
          <div
            key={id}
            className={cn(
              "relative flex flex-col rounded-2xl border p-6",
              plan.highlight
                ? "border-cyan-500/50 bg-gradient-to-b from-cyan-500/10 to-navy-850 shadow-glow-cyan"
                : "border-white/10 bg-navy-850/60",
            )}
          >
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge tone={plan.highlight ? "cyan" : "slate"}>{plan.badge}</Badge>
              </div>
            )}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-white">{plan.name}</h3>
              <p className="text-sm text-slate-400">{plan.tagline}</p>
            </div>
            <div className="mb-5 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white">{plan.price}</span>
              <span className="text-sm text-slate-400">
                {plan.interval === "monatlich" ? "/Monat" : plan.interval === "einmalig" ? "einmalig" : ""}
              </span>
            </div>
            <ul className="mb-6 flex-1 space-y-2.5 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-slate-300">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={buttonStyles(plan.highlight ? "primary" : "secondary", "md")}
            >
              {plan.id === "lite" ? "Jetzt sichern" : "Plan wählen"}
            </Link>
            {!checkoutUrl && (
              <p className="mt-2 text-center text-[11px] text-slate-500">
                Checkout-Link folgt (Platzhalter)
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
