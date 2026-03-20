import { FullWidthLayoutShell } from "@/components/layout/full-width-layout-shell";
import { LineChart } from "@/components/charts/line-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trendData } from "@/features/analytics/data";

export default function FullWidthAnalyticsPage() {
  return (
    <FullWidthLayoutShell>
      <Card>
        <CardHeader><CardTitle>Full Width Analytics Canvas</CardTitle></CardHeader>
        <CardContent><LineChart data={trendData} /></CardContent>
      </Card>
    </FullWidthLayoutShell>
  );
}
