import * as React from "react";
import { cn } from "@/lib/format";

type Tone = "cyan" | "electric" | "green" | "amber" | "red" | "slate" | "violet";

const TONES: Record<Tone, string> = {
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  electric: "bg-electric-500/15 text-electric-400 border-electric-500/30",
  green: "bg-accent-green/15 text-accent-green border-accent-green/30",
  amber: "bg-accent-amber/15 text-accent-amber border-accent-amber/30",
  red: "bg-accent-red/15 text-accent-red border-accent-red/30",
  slate: "bg-white/5 text-slate-300 border-white/10",
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
};

export function Badge({
  tone = "slate",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span className={cn("pill", TONES[tone], className)} {...props} />;
}

/** Badge, der eine vorgefertigte Tailwind-Klassenkette akzeptiert (z.B. Status-Farben). */
export function StatusBadge({
  classes,
  children,
}: {
  classes: string;
  children: React.ReactNode;
}) {
  return <span className={cn("pill", classes)}>{children}</span>;
}
