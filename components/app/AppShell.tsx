"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/format";
import {
  IconDashboard,
  IconWand,
  IconUsers,
  IconClock,
  IconBook,
  IconStore,
  IconShield,
  IconLayers,
  IconMessage,
  IconArrowRight,
} from "@/components/icons";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <IconDashboard className="h-[18px] w-[18px]" /> },
  { href: "/analyzer", label: "DM Analyzer", icon: <IconWand className="h-[18px] w-[18px]" /> },
  { href: "/leads", label: "Lead Pipeline", icon: <IconUsers className="h-[18px] w-[18px]" /> },
  { href: "/followups", label: "Follow-up Center", icon: <IconClock className="h-[18px] w-[18px]" /> },
  { href: "/dm-typen", label: "DM-Typen", icon: <IconMessage className="h-[18px] w-[18px]" /> },
  { href: "/scripts", label: "Script Library", icon: <IconBook className="h-[18px] w-[18px]" /> },
  { href: "/plattformen", label: "Plattformen", icon: <IconLayers className="h-[18px] w-[18px]" /> },
  { href: "/profile", label: "Angebotsprofil", icon: <IconStore className="h-[18px] w-[18px]" /> },
  { href: "/admin", label: "Admin", icon: <IconShield className="h-[18px] w-[18px]" />, adminOnly: true },
];

export interface ShellUser {
  name: string;
  plan: string;
  role: string;
}
export interface ShellUsage {
  used: number;
  limit: number;
  unlimited: boolean;
}

export function AppShell({
  user,
  usage,
  children,
}: {
  user: ShellUser;
  usage: ShellUsage;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const items = NAV.filter((n) => !n.adminOnly || user.role === "admin");

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-navy-900/80 backdrop-blur-xl transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo href="/dashboard" />
          <button
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Menü schließen"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {items.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-gradient-to-r from-cyan-500/20 to-electric-500/10 text-white shadow-[inset_0_0_0_1px_rgba(34,211,238,0.25)]"
                    : "text-slate-400 hover:bg-white/5 hover:text-white",
                )}
              >
                <span className={active ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300"}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <UsageMeter usage={usage} plan={user.plan} />
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass-nav sticky top-0 z-30 flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <button
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Menü öffnen"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex flex-1 items-center justify-end gap-3">
            <span className="hidden text-sm text-slate-400 sm:inline">
              Hallo, <span className="font-medium text-white">{user.name}</span>
            </span>
            <span className="pill border-cyan-500/30 bg-cyan-500/10 capitalize text-cyan-300">
              {user.plan}
            </span>
            <Link
              href="/analyzer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-electric-500 px-3.5 py-2 text-sm font-semibold text-white shadow-glow-cyan transition hover:from-cyan-400 hover:to-electric-400"
            >
              <IconWand className="h-4 w-4" /> Neue Antwort
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

function UsageMeter({ usage, plan }: { usage: ShellUsage; plan: string }) {
  const pct = usage.unlimited ? 100 : Math.min(100, Math.round((usage.used / Math.max(usage.limit, 1)) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-slate-400">Antworten</span>
        <span className="font-medium text-slate-200">
          {usage.used}
          {usage.unlimited ? " / ∞" : ` / ${usage.limit}`}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            pct > 90 && !usage.unlimited
              ? "bg-accent-red"
              : "bg-gradient-to-r from-cyan-500 to-electric-500",
          )}
          style={{ width: `${usage.unlimited ? 30 : pct}%` }}
        />
      </div>
      {plan === "free" && (
        <Link
          href="/pricing"
          className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/20"
        >
          Upgrade <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
