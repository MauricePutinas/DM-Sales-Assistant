import Link from "next/link";
import { Logo } from "@/components/Logo";
import { buttonStyles } from "@/components/ui/Button";

export function MarketingNav() {
  return (
    <header className="glass-nav sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <a href="/#features" className="transition hover:text-white">
            Features
          </a>
          <a href="/#demo" className="transition hover:text-white">
            Demo
          </a>
          <Link href="/pricing" className="transition hover:text-white">
            Preise
          </Link>
          <a href="/#faq" className="transition hover:text-white">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className={buttonStyles("ghost", "sm")}>
            Login
          </Link>
          <Link href="/dashboard" className={buttonStyles("primary", "sm")}>
            Kostenlos starten
          </Link>
        </div>
      </div>
    </header>
  );
}
