import { AnimatedGrid } from "@/components/layout/AnimatedGrid";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <AnimatedGrid />
      <TopBar />
      <div className="flex min-h-[calc(100vh-0px)]">
        <Sidebar />
        <main className="flex-1 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
