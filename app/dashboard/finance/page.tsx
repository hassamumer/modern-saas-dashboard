import { BarChart } from "@/components/charts/bar-chart";
import { KpiCard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const financeData = [
  { label: "Ops", value: 52000 },
  { label: "Product", value: 94000 },
  { label: "Sales", value: 65000 },
  { label: "Marketing", value: 42000 },
];

export default function FinanceDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Finance Dashboard</h1>
        <p className="text-sm text-muted-foreground">Cash flow, spend categories, and budget pacing.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <KpiCard title="MRR" value="$182,000" delta={8.4} />
        <KpiCard title="Burn Rate" value="$91,000" delta={-2.1} />
        <KpiCard title="Runway" value="19 months" delta={3.8} />
      </section>

      <Card>
        <CardHeader><CardTitle>Department Spend</CardTitle></CardHeader>
        <CardContent><BarChart data={financeData} /></CardContent>
      </Card>
    </div>
  );
}
