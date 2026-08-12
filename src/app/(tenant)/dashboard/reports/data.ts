export interface ReportsStats {
  reportsAvailable: number;
  scheduledReports: number;
  exportsThisMonth: number;
  criticalTrends: number;
}

export const REPORTS_STATS: ReportsStats = {
  reportsAvailable: 32,
  scheduledReports: 7,
  exportsThisMonth: 48,
  criticalTrends: 5,
};

export type TrendTone = "success" | "critical";

export interface SparklinePoint {
  label: string;
  value: number;
}

export interface MiniAnalyticsCardData {
  id: string;
  title: string;
  subtitle: string;
  value: string;
  trend: string;
  trendTone: TrendTone;
  /** Fixed per-metric accent (icon + sparkline line) — independent of trend direction. */
  accentColor: string;
  sparkline: SparklinePoint[];
}

export const MINI_ANALYTICS_CARDS: MiniAnalyticsCardData[] = [
  {
    id: "incident-frequency",
    title: "Incident Frequency",
    subtitle: "Total incidents",
    value: "18",
    trend: "▲ 14%",
    trendTone: "critical",
    accentColor: "#2A5DA6",
    sparkline: [
      { label: "W1", value: 11 },
      { label: "W2", value: 13 },
      { label: "W3", value: 12 },
      { label: "W4", value: 15 },
      { label: "W5", value: 16 },
      { label: "W6", value: 18 },
    ],
  },
  {
    id: "attendance-trend",
    title: "Attendance Trend",
    subtitle: "Avg daily attendance",
    value: "93%",
    trend: "▲ 5%",
    trendTone: "success",
    accentColor: "#0E7C7B",
    sparkline: [
      { label: "W1", value: 87 },
      { label: "W2", value: 88 },
      { label: "W3", value: 90 },
      { label: "W4", value: 91 },
      { label: "W5", value: 92 },
      { label: "W6", value: 93 },
    ],
  },
  {
    id: "daily-log-completion",
    title: "Daily Log Completion",
    subtitle: "Completion rate",
    value: "89%",
    trend: "▲ 6%",
    trendTone: "success",
    accentColor: "#2A5DA6",
    sparkline: [
      { label: "W1", value: 81 },
      { label: "W2", value: 83 },
      { label: "W3", value: 84 },
      { label: "W4", value: 86 },
      { label: "W5", value: 88 },
      { label: "W6", value: 89 },
    ],
  },
  {
    id: "inventory-usage",
    title: "Inventory Usage",
    subtitle: "Avg usage rate",
    value: "72%",
    trend: "▼ 3%",
    trendTone: "critical",
    accentColor: "#E8A33D",
    sparkline: [
      { label: "W1", value: 78 },
      { label: "W2", value: 77 },
      { label: "W3", value: 75 },
      { label: "W4", value: 74 },
      { label: "W5", value: 73 },
      { label: "W6", value: 72 },
    ],
  },
  {
    id: "compliance-score",
    title: "Compliance Score",
    subtitle: "Overall score",
    value: "92%",
    trend: "▲ 4%",
    trendTone: "success",
    accentColor: "#7656D6",
    sparkline: [
      { label: "W1", value: 85 },
      { label: "W2", value: 86 },
      { label: "W3", value: 88 },
      { label: "W4", value: 89 },
      { label: "W5", value: 91 },
      { label: "W6", value: 92 },
    ],
  },
];

export const MEDICATION_COMPLIANCE_MINI = {
  title: "Medication Compliance",
  subtitle: "Compliance rate",
  value: "99%",
  trend: "▲ 3%",
  compliant: 96,
  nonCompliant: 4,
};

export const REPORT_TYPE_OPTIONS = [
  { value: "Attendance Report", label: "Attendance Report" },
  { value: "Incident Report", label: "Incident Report" },
  { value: "Medication Compliance Report", label: "Medication Compliance Report" },
  { value: "Client Daily Log Report", label: "Client Daily Log Report" },
  { value: "Staff Overtime Report", label: "Staff Overtime Report" },
  { value: "Compliance Report", label: "Compliance Report" },
  { value: "Inventory Report", label: "Inventory Report" },
  { value: "Appointment Report", label: "Appointment Report" },
  { value: "Payroll Hours Export", label: "Payroll Hours Export" },
];

export const REPORT_RESIDENCE_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Sunrise Residence", label: "Sunrise Residence" },
  { value: "Riverside House", label: "Riverside House" },
  { value: "Meadow View", label: "Meadow View" },
];

export const REPORT_CLIENT_OPTIONS = [{ value: "all", label: "All Clients" }];
export const REPORT_STAFF_OPTIONS = [{ value: "all", label: "All Staff" }];
export const REPORT_STATUS_OPTIONS = [{ value: "all", label: "All Statuses" }];
export const REPORT_SEVERITY_OPTIONS = [{ value: "all", label: "All Severities" }];
export const REPORT_CATEGORY_OPTIONS = [{ value: "all", label: "All Categories" }];

export const REPORT_EXPORT_FORMAT_OPTIONS = [
  { value: "PDF", label: "PDF" },
  { value: "CSV", label: "CSV" },
  { value: "Excel", label: "Excel" },
];

export const DEFAULT_REPORT_DATE_RANGE = "May 12 – Jun 11, 2024";

export interface WeeklySeriesPoint {
  label: string;
  primary: number;
  secondary: number;
}

export const OVERTIME_COSTS = {
  total: "$8,750",
  trend: "▲ 12.2%",
  subtitle: "OT hours & cost by staff",
  legendPrimary: "OT Cost ($)",
  legendSecondary: "OT Hours",
  series: [
    { label: "W1", primary: 1120, secondary: 32 },
    { label: "W2", primary: 1340, secondary: 38 },
    { label: "W3", primary: 1480, secondary: 41 },
    { label: "W4", primary: 1610, secondary: 45 },
    { label: "W5", primary: 1490, secondary: 42 },
    { label: "W6", primary: 1710, secondary: 48 },
  ] as WeeklySeriesPoint[],
};

export const CLIENT_BEHAVIOR_TRENDS = {
  value: "18",
  note: "incidents · ▼ 14% vs prior",
  trend: "▼ 14%",
  subtitle: "Incidents & alerts over time",
  legendPrimary: "Incidents",
  legendSecondary: "Alerts",
  series: [
    { label: "May 22", primary: 5, secondary: 8 },
    { label: "May 27", primary: 4, secondary: 7 },
    { label: "Jun 1", primary: 3, secondary: 6 },
    { label: "Jun 6", primary: 4, secondary: 5 },
    { label: "Jun 11", primary: 2, secondary: 4 },
  ] as WeeklySeriesPoint[],
};

export const STAFFING_SHORTAGES = {
  value: "92%",
  note: "avg shift coverage",
  badge: "6 gaps",
  subtitle: "Coverage vs required shifts",
  legendPrimary: "Covered %",
  legendSecondary: "Required",
  series: [
    { label: "Mon", primary: 94, secondary: 100 },
    { label: "Tue", primary: 91, secondary: 100 },
    { label: "Wed", primary: 96, secondary: 100 },
    { label: "Thu", primary: 88, secondary: 100 },
    { label: "Fri", primary: 90, secondary: 100 },
    { label: "Sat", primary: 93, secondary: 100 },
  ] as WeeklySeriesPoint[],
};

export const PAYROLL_SUMMARIES = {
  value: "$106.2K",
  note: "net payroll · this period",
  trend: "▲ 8.1%",
  subtitle: "Gross, deductions & net pay",
  legendPrimary: "Gross ($K)",
  legendSecondary: "Deductions ($K)",
  series: [
    { label: "Jan", primary: 98.2, secondary: 15.1 },
    { label: "Feb", primary: 102.4, secondary: 15.6 },
    { label: "Mar", primary: 108.1, secondary: 16.4 },
    { label: "Apr", primary: 115.3, secondary: 17.2 },
    { label: "May", primary: 119.6, secondary: 17.9 },
    { label: "Jun", primary: 124.9, secondary: 18.7 },
  ] as WeeklySeriesPoint[],
};

export interface ResidenceOccupancy {
  name: string;
  occupied: number;
  capacity: number;
  percent: number;
  color: string;
}

export const OCCUPANCY_RATES = {
  value: "87%",
  note: "avg occupancy · 68/78 beds",
  trend: "▲ 3%",
  subtitle: "Residence occupancy & capacity",
  residences: [
    { name: "Sunrise Residence", occupied: 24, capacity: 26, percent: 92, color: "#0E7C7B" },
    { name: "Riverside House", occupied: 22, capacity: 28, percent: 79, color: "#2A5DA6" },
    { name: "Meadow View", occupied: 22, capacity: 24, percent: 92, color: "#7656D6" },
  ] as ResidenceOccupancy[],
};

export type ReportFormat = "PDF" | "CSV" | "Excel";

export interface ReportLibraryEntry {
  id: string;
  name: string;
  category: string;
  categoryColor: string;
  scope: string;
  lastGenerated: string;
  format: ReportFormat;
  schedule: string | null;
}

export const REPORT_LIBRARY: ReportLibraryEntry[] = [
  {
    id: "rep-1",
    name: "Attendance Report",
    category: "Attendance",
    categoryColor: "#0E7C7B",
    scope: "All Residences",
    lastGenerated: "Jun 10, 2024 · 8:15 AM",
    format: "PDF",
    schedule: "Daily at 8:00 AM",
  },
  {
    id: "rep-2",
    name: "Incident Report",
    category: "Incidents",
    categoryColor: "#D64545",
    scope: "All Residences",
    lastGenerated: "Jun 9, 2024 · 7:45 AM",
    format: "PDF",
    schedule: null,
  },
  {
    id: "rep-3",
    name: "Medication Compliance Report",
    category: "Medication",
    categoryColor: "#3FA66D",
    scope: "All Residences",
    lastGenerated: "Jun 10, 2024 · 9:10 AM",
    format: "PDF",
    schedule: "Daily at 9:00 AM",
  },
  {
    id: "rep-4",
    name: "Client Daily Log Report",
    category: "Daily Logs",
    categoryColor: "#2A5DA6",
    scope: "All Residences",
    lastGenerated: "Jun 10, 2024 · 7:30 AM",
    format: "CSV",
    schedule: "Daily at 7:30 AM",
  },
  {
    id: "rep-5",
    name: "Staff Overtime Report",
    category: "Staffing",
    categoryColor: "#B4791C",
    scope: "All Staff",
    lastGenerated: "Jun 8, 2024 · 6:20 AM",
    format: "Excel",
    schedule: "Weekly on Sun",
  },
  {
    id: "rep-6",
    name: "Compliance Report",
    category: "Compliance",
    categoryColor: "#61758D",
    scope: "All Residences",
    lastGenerated: "Jun 9, 2024 · 5:05 PM",
    format: "PDF",
    schedule: "Monthly on 1st",
  },
  {
    id: "rep-7",
    name: "Inventory Report",
    category: "Inventory",
    categoryColor: "#E8A33D",
    scope: "All Residences",
    lastGenerated: "Jun 10, 2024 · 10:05 AM",
    format: "CSV",
    schedule: null,
  },
  {
    id: "rep-8",
    name: "Appointment Report",
    category: "Appointments",
    categoryColor: "#2A5DA6",
    scope: "All Clients",
    lastGenerated: "Jun 11, 2024 · 7:00 AM",
    format: "PDF",
    schedule: "Daily at 7:00 AM",
  },
  {
    id: "rep-9",
    name: "Payroll Hours Export",
    category: "Payroll",
    categoryColor: "#B4791C",
    scope: "All Staff",
    lastGenerated: "Jun 7, 2024 · 4:45 PM",
    format: "Excel",
    schedule: "Bi-weekly on Fri",
  },
];
