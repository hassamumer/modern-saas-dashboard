import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const templates = [
  { title: "Analytics Dashboard", href: "/dashboard/analytics", description: "KPIs, trends, and growth charts." },
  { title: "CRM Dashboard", href: "/dashboard/crm", description: "Pipeline management and account health." },
  { title: "Finance Dashboard", href: "/dashboard/finance", description: "Revenue, spend, and budget performance." },
  { title: "Admin Panel", href: "/dashboard/admin", description: "Access control, operational alerts, and audits." },
];

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-8 px-4 py-12 md:px-6">
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Modern SaaS Dashboard UI System</h1>
        <p className="max-w-3xl text-muted-foreground">
          A reusable design system and component library built with Next.js App Router, strict TypeScript, Tailwind CSS, and shadcn-style primitives.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/components">Browse Component Showcase</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard/analytics">Open Analytics Template</Link>
          </Button>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        {templates.map((template) => (
          <Card key={template.href}>
            <CardHeader>
              <CardTitle>{template.title}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" asChild>
                <Link href={template.href}>Open Template</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
