import {
  AlertTriangle,
  Building2,
  CalendarClock,
  CalendarDays,
  Clock,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  NotebookPen,
  Package,
  PieChart,
  Pill,
  ShieldCheck,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";

export const MODULE_ICONS: Record<string, ReactNode> = {
  dashboard: <LayoutDashboard className="size-4" />,
  residences: <Building2 className="size-4" />,
  staff: <Users className="size-4" />,
  scheduling: <CalendarClock className="size-4" />,
  attendance: <Clock className="size-4" />,
  dailyLogs: <NotebookPen className="size-4" />,
  incidents: <AlertTriangle className="size-4" />,
  medicationMar: <Pill className="size-4" />,
  inventory: <Package className="size-4" />,
  users: <UserCog className="size-4" />,
  reportsAnalytics: <PieChart className="size-4" />,
  complianceAudit: <ShieldCheck className="size-4" />,
  financePayroll: <Wallet className="size-4" />,
  documentsManagement: <FileText className="size-4" />,
  appointments: <CalendarDays className="size-4" />,
  supportTickets: <LifeBuoy className="size-4" />,
};

export const CURRENCY_OPTIONS = [
  { value: "USD — US Dollar ($)", label: "USD — US Dollar ($)" },
  { value: "EUR — Euro (€)", label: "EUR — Euro (€)" },
  { value: "GBP — British Pound (£)", label: "GBP — British Pound (£)" },
];

export const TRIAL_PERIOD_OPTIONS = [
  { value: "No trial", label: "No trial" },
  { value: "7 days", label: "7 days" },
  { value: "14 days", label: "14 days" },
  { value: "30 days", label: "30 days" },
];
