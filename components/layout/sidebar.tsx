"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { dashboardNav } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Sidebar({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (value: boolean) => void }) {
  const pathname = usePathname();

  return (
    <aside className={cn("hidden border-r bg-card transition-all md:flex md:flex-col", collapsed ? "w-20" : "w-64")}>
      <div className="flex h-16 items-center justify-between border-b px-4">
        <span className={cn("font-semibold", collapsed && "sr-only")}>SaaS Kit</span>
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
      <nav className="space-y-1 p-3">
        {dashboardNav.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <div key={item.title}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
                )}
              >
                <item.icon className="h-4 w-4" />
                {!collapsed && <span>{item.title}</span>}
              </Link>
              {!collapsed && item.children && (
                <div className="mt-1 space-y-1 pl-9">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} className="block text-xs text-muted-foreground hover:text-foreground">
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
