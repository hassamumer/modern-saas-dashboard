import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Briefcase,
  CreditCard,
  Gauge,
  Home,
  Settings,
  Shield,
  Users,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  children?: { title: string; href: string }[];
};

export const dashboardNav: NavItem[] = [
  { title: "Analytics", href: "/dashboard/analytics", icon: Gauge },
  {
    title: "CRM",
    href: "/dashboard/crm",
    icon: Users,
    children: [
      { title: "Accounts", href: "/dashboard/crm#accounts" },
      { title: "Pipeline", href: "/dashboard/crm#pipeline" },
    ],
  },
  { title: "Finance", href: "/dashboard/finance", icon: CreditCard },
  { title: "Admin", href: "/dashboard/admin", icon: Shield },
];

export const secondaryNav: NavItem[] = [
  { title: "Overview", href: "/", icon: Home },
  { title: "Projects", href: "/dashboard/analytics", icon: Briefcase },
  { title: "Reports", href: "/dashboard/finance", icon: BarChart3 },
  { title: "Settings", href: "/components", icon: Settings },
];
