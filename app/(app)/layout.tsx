import { AppShell } from "@/components/app/AppShell";
import { getCurrentUser } from "@/lib/user";
import { getUsage } from "@/lib/usage";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const usage = await getUsage(user.id);

  return (
    <AppShell
      user={{ name: user.name ?? "Creator", plan: user.plan, role: user.role }}
      usage={{ used: usage.used, limit: usage.limit, unlimited: usage.unlimited }}
    >
      {children}
    </AppShell>
  );
}
