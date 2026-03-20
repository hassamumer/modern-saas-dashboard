import { BarChart } from "@/components/charts/bar-chart";
import { LineChart } from "@/components/charts/line-chart";
import { PieChart } from "@/components/charts/pie-chart";
import { DealsTable } from "@/components/ui/deals-table";
import { KpiCard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { revenueData, segmentData, trendData } from "@/features/analytics/data";

export default function AnalyticsDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
        <p className="text-sm text-muted-foreground">Performance trends and conversion health.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Monthly Revenue" value="$213,400" delta={14.2} />
        <KpiCard title="Active Customers" value="9,842" delta={5.1} />
        <KpiCard title="Churn Rate" value="2.4%" delta={-0.8} />
        <KpiCard title="NPS" value="62" delta={3.4} />
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader><CardTitle>Growth Trend</CardTitle></CardHeader>
          <CardContent><LineChart data={trendData} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Customer Segments</CardTitle></CardHeader>
          <CardContent><PieChart data={segmentData} /></CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader><CardTitle>Quarterly Revenue</CardTitle></CardHeader>
        <CardContent><BarChart data={revenueData} /></CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Open Deals</CardTitle></CardHeader>
        <CardContent><DealsTable /></CardContent>
      </Card>
    </div>
  );
}
