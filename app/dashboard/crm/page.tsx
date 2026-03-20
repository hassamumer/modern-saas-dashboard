import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const accounts = [
  { name: "Acme Inc.", owner: "Mina", health: 86, status: "Active" },
  { name: "Nimbus", owner: "Salim", health: 57, status: "At Risk" },
  { name: "Bluegrid", owner: "Tariq", health: 92, status: "Active" },
];

export default function CrmDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">CRM Dashboard</h1>
        <p className="text-sm text-muted-foreground">Pipeline visibility and account health tracking.</p>
      </div>

      <Alert variant="warning">
        <AlertTitle>Pipeline Slippage</AlertTitle>
        <AlertDescription>3 opportunities are likely to slip beyond this quarter. Review owner follow-ups.</AlertDescription>
      </Alert>

      <section id="accounts" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {accounts.map((account) => (
          <Card key={account.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {account.name}
                <Badge variant={account.status === "Active" ? "success" : "warning"}>{account.status}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Owner: {account.owner}</p>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Health Score</p>
                <Progress value={account.health} />
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
