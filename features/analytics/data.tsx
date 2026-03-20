export type Deal = {
  id: string;
  company: string;
  stage: "Lead" | "Qualified" | "Proposal" | "Won";
  value: number;
};

export const deals: Deal[] = [
  { id: "D-1001", company: "Northstar Labs", stage: "Lead", value: 12000 },
  { id: "D-1002", company: "Atlas Cloud", stage: "Qualified", value: 26000 },
  { id: "D-1003", company: "PixelForge", stage: "Proposal", value: 42000 },
  { id: "D-1004", company: "DeltaPay", stage: "Won", value: 76000 },
  { id: "D-1005", company: "Monarch AI", stage: "Proposal", value: 54000 },
];

export const trendData = [
  { label: "Jan", value: 22 },
  { label: "Feb", value: 34 },
  { label: "Mar", value: 40 },
  { label: "Apr", value: 38 },
  { label: "May", value: 52 },
  { label: "Jun", value: 61 },
];

export const revenueData = [
  { label: "Q1", value: 124000 },
  { label: "Q2", value: 148000 },
  { label: "Q3", value: 171000 },
  { label: "Q4", value: 213000 },
];

export const segmentData = [
  { label: "Startup", value: 45, color: "hsl(var(--primary))" },
  { label: "SMB", value: 30, color: "hsl(var(--secondary))" },
  { label: "Enterprise", value: 25, color: "hsl(var(--warning))" },
];
