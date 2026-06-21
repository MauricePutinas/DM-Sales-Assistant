import { cn } from "@/lib/format";

type Tone = "cyan" | "electric" | "amber" | "green" | "red" | "violet";

const TONES: Record<Tone, string> = {
  cyan: "text-cyan-400 bg-cyan-500/15",
  electric: "text-electric-400 bg-electric-500/15",
  amber: "text-accent-amber bg-accent-amber/15",
  green: "text-accent-green bg-accent-green/15",
  red: "text-accent-red bg-accent-red/15",
  violet: "text-violet-300 bg-violet-500/15",
};

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "cyan",
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon?: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-extrabold text-white">{value}</p>
          {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
        </div>
        {icon && (
          <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl", TONES[tone])}>
            {icon}
          </span>
        )}
      </div>
    </div>
  );
}
