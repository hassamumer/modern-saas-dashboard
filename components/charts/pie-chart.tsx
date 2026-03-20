"use client";

import { Cell, Pie, PieChart as RePieChart, ResponsiveContainer, Tooltip } from "recharts";

export type PieChartDatum = { label: string; value: number; color: string };

export function PieChart({ data }: { data: PieChartDatum[] }) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Pie data={data} dataKey="value" nameKey="label" innerRadius={48} outerRadius={90}>
            {data.map((entry) => (
              <Cell key={entry.label} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}
