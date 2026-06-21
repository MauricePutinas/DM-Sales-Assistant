import * as React from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-500 to-electric-500 text-white shadow-glow-cyan hover:from-cyan-400 hover:to-electric-400",
  secondary: "bg-white/10 text-slate-100 hover:bg-white/15 border border-white/10",
  outline: "border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10",
  ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
  danger: "bg-accent-red/90 text-white hover:bg-accent-red",
};

const SIZES: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function buttonStyles(variant: Variant = "primary", size: Size = "md"): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", className, ...props },
  ref,
) {
  return <button ref={ref} className={cn(buttonStyles(variant, size), className)} {...props} />;
});
