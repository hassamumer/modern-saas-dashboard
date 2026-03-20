"use client";

import { useLocalStorage } from "@/hooks/use-local-storage";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNavbar } from "@/components/layout/top-navbar";

export function DashboardLayoutShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useLocalStorage<boolean>("sidebar-collapsed", false);

  return (
    <div className="flex min-h-screen bg-muted/20">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex min-h-screen flex-1 flex-col">
        <TopNavbar />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
