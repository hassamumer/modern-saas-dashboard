"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { deals, type Deal } from "@/features/analytics/data";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";

const stageVariantMap: Record<Deal["stage"], "secondary" | "warning" | "default" | "success"> = {
  Lead: "secondary",
  Qualified: "warning",
  Proposal: "default",
  Won: "success",
};

const dealColumns: ColumnDef<Deal>[] = [
  { accessorKey: "id", header: "Deal ID" },
  { accessorKey: "company", header: "Company" },
  {
    accessorKey: "stage",
    header: "Stage",
    cell: ({ row }) => <Badge variant={stageVariantMap[row.original.stage]}>{row.original.stage}</Badge>,
  },
  {
    accessorKey: "value",
    header: "Value",
    cell: ({ row }) => `$${row.original.value.toLocaleString()}`,
  },
];

export function DealsTable() {
  return <DataTable columns={dealColumns} data={deals} filterColumn="company" />;
}
