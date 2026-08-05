export interface ReportStat {
  id: string;
  label: string;
  value: string;
  trend: { direction: "up" | "down"; value: string };
  compareLabel: string;
}

export const REPORT_STATS: ReportStat[] = [
  {
    id: "monthly-revenue",
    label: "Monthly Revenue",
    value: "$248,540",
    trend: { direction: "up", value: "15.3%" },
    compareLabel: "vs Apr 12 – May 11",
  },
  {
    id: "tenant-growth",
    label: "Tenant Growth",
    value: "128",
    trend: { direction: "up", value: "12.3%" },
    compareLabel: "vs Apr 12 – May 11",
  },
  {
    id: "active-users",
    label: "Active Users",
    value: "2,845",
    trend: { direction: "up", value: "9.7%" },
    compareLabel: "vs Apr 12 – May 11",
  },
  {
    id: "churn-rate",
    label: "Churn Rate",
    value: "2.35%",
    trend: { direction: "down", value: "-0.42pp" },
    compareLabel: "vs Apr 12 – May 11",
  },
];

export type TenantPerformanceStatus = "Active" | "Inactive";

export interface TenantPerformanceRow {
  id: string;
  sl: number;
  organization: string;
  initials: string;
  activeUsers: number;
  monthlyRevenue: number;
  growth: number;
  status: TenantPerformanceStatus;
}

export const INITIAL_TENANT_PERFORMANCE: TenantPerformanceRow[] = [
  {
    id: "1",
    sl: 1,
    organization: "Acme Corporation",
    initials: "AC",
    activeUsers: 512,
    monthlyRevenue: 45680,
    growth: 18.2,
    status: "Active",
  },
  {
    id: "2",
    sl: 2,
    organization: "Globex Industries",
    initials: "GI",
    activeUsers: 340,
    monthlyRevenue: 31200,
    growth: 11.6,
    status: "Active",
  },
  {
    id: "3",
    sl: 3,
    organization: "Northwind Solutions",
    initials: "NS",
    activeUsers: 96,
    monthlyRevenue: 8900,
    growth: -3.4,
    status: "Inactive",
  },
  {
    id: "4",
    sl: 4,
    organization: "Blue Dart Services",
    initials: "BD",
    activeUsers: 214,
    monthlyRevenue: 19850,
    growth: 6.8,
    status: "Active",
  },
  {
    id: "5",
    sl: 5,
    organization: "TechSphere LLC",
    initials: "TL",
    activeUsers: 478,
    monthlyRevenue: 42300,
    growth: 14.1,
    status: "Active",
  },
  {
    id: "6",
    sl: 6,
    organization: "Harborview Health",
    initials: "HH",
    activeUsers: 305,
    monthlyRevenue: 27650,
    growth: -1.9,
    status: "Inactive",
  },
  {
    id: "7",
    sl: 7,
    organization: "Riverside Care Group",
    initials: "RC",
    activeUsers: 187,
    monthlyRevenue: 16420,
    growth: 8.3,
    status: "Active",
  },
  {
    id: "8",
    sl: 8,
    organization: "Summit Partners",
    initials: "SP",
    activeUsers: 62,
    monthlyRevenue: 5300,
    growth: 2.5,
    status: "Active",
  },
];
