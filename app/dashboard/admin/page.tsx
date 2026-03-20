import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const audit = [
  { actor: "mina@company.com", action: "Updated permissions", severity: "warning" },
  { actor: "ops-bot", action: "Rotated API keys", severity: "default" },
  { actor: "security@company.com", action: "Blocked suspicious login", severity: "danger" },
];

export default function AdminPanelPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admin Panel</h1>
        <p className="text-sm text-muted-foreground">Operational controls, role security, and event audit trail.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Environments</CardTitle></CardHeader><CardContent><Skeleton className="h-24 w-full" /></CardContent></Card>
        <Card><CardHeader><CardTitle>Role Matrix</CardTitle></CardHeader><CardContent><Skeleton className="h-24 w-full" /></CardContent></Card>
        <Card><CardHeader><CardTitle>Incidents</CardTitle></CardHeader><CardContent><Skeleton className="h-24 w-full" /></CardContent></Card>
      </section>

      <Card>
        <CardHeader><CardTitle>Recent Audit Events</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {audit.map((item) => (
            <div key={`${item.actor}-${item.action}`} className="flex items-center justify-between rounded-md border p-3">
              <div>
                <p className="text-sm font-medium">{item.action}</p>
                <p className="text-xs text-muted-foreground">{item.actor}</p>
              </div>
              <Badge variant={item.severity as "warning" | "default" | "danger"}>{item.severity}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
