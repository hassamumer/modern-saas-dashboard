import { TopNavbar } from "@/components/layout/top-navbar";

export function FullWidthLayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/20">
      <TopNavbar />
      <main className="mx-auto w-full max-w-7xl p-4 md:p-6">{children}</main>
    </div>
  );
}
