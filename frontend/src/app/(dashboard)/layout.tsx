import { getUserProfile } from "@/lib/server/user";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { TooltipProvider } from "@/components/ui/tooltip";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
   const user = await getUserProfile()
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[var(--clay-bg)] font-sans text-[var(--clay-ink)] selection:bg-[var(--clay-peach)] selection:text-[var(--clay-primary-ink)]">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar profile={user ?? null} />

        <main className="flex-1 overflow-y-auto bg-[var(--clay-bg)] p-6">
          <TooltipProvider>{children}</TooltipProvider>
        </main>
      </div>
    </div>
  );
}
