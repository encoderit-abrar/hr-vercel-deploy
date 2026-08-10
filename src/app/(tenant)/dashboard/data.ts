export interface CriticalAlert {
  id: string;
  label: string;
  detail: string;
}

export const CRITICAL_ALERTS: CriticalAlert[] = [
  { id: "1", label: "Missed Shift", detail: "Pine Ridge (1h ago)" },
  { id: "2", label: "Late Clock-in", detail: "Sarah J." },
  { id: "3", label: "Missed Medication", detail: "Client #402" },
  { id: "4", label: "High Severity", detail: "Fall at Oak Haven" },
];

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  tone?: "default" | "success" | "danger";
  valueClassName?: string;
}

export const DASHBOARD_STATS: DashboardStat[] = [
  { id: "residences", label: "Residences", value: "8" },
  { id: "activeClients", label: "Active Clients", value: "42" },
  { id: "staffOnDuty", label: "Staff on Duty", value: "27" },
  {
    id: "openIncidents",
    label: "Open Incidents",
    value: "3",
    tone: "danger",
    valueClassName: "text-critical",
  },
  { id: "medicationDue", label: "Medication Due", value: "15" },
  { id: "missingLogs", label: "Missing Logs", value: "4" },
  { id: "pendingTasks", label: "Pending Tasks", value: "9" },
  {
    id: "compliance",
    label: "Compliance",
    value: "98%",
    tone: "success",
    valueClassName: "text-success-strong",
  },
];

export type TagVariant =
  | "cyan"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "purple";

export interface OperationMetric {
  id: string;
  label: string;
  value: string;
  valueTone?: "default" | "critical" | "warning";
  suffixLabel?: string;
  badge?: { label: string; variant: TagVariant };
}

export const TODAYS_OPERATIONS: OperationMetric[] = [
  { id: "shiftsCovered", label: "Shifts Covered", value: "18/20" },
  {
    id: "staffClockedIn",
    label: "Staff Clocked In",
    value: "12",
    badge: { label: "Active", variant: "success" },
  },
  { id: "appointmentsToday", label: "Appointments Today", value: "6" },
  {
    id: "openShifts",
    label: "Open Shifts",
    value: "2",
    valueTone: "critical",
    badge: { label: "FILL NOW", variant: "danger" },
  },
  { id: "dailyLogsCompleted", label: "Daily Logs Completed", value: "34/38" },
  {
    id: "medicationStatus",
    label: "Medication Status",
    value: "15",
    valueTone: "warning",
    suffixLabel: "Remaining",
  },
];

export interface ShiftCoveragePoint {
  day: string;
  value: number;
}

export const SHIFT_COVERAGE_TREND: ShiftCoveragePoint[] = [
  { day: "MON", value: 78 },
  { day: "TUE", value: 84 },
  { day: "WED", value: 100 },
  { day: "THU", value: 68 },
  { day: "FRI", value: 95 },
  { day: "SAT", value: 65 },
  { day: "SUN", value: 92 },
];

export const MEDICATION_COMPLIANCE = {
  accuracy: 90,
  administered: 324,
  missed: 4,
};

export type ActivityModule = "MEDS" | "INCIDENT" | "LOGS";

export interface ActivityLogEntry {
  id: string;
  time: string;
  module: ActivityModule;
  residence: string;
  user: string;
  activity: string;
}

export const RECENT_ACTIVITY: ActivityLogEntry[] = [
  {
    id: "1",
    time: "09:42 AM",
    module: "MEDS",
    residence: "Oak Haven",
    user: "James Carter",
    activity: "Medication Administered - Client #204",
  },
  {
    id: "2",
    time: "09:15 AM",
    module: "INCIDENT",
    residence: "Pine Ridge",
    user: "Sarah J.",
    activity: "Fall Reported - Client #102",
  },
  {
    id: "3",
    time: "08:50 AM",
    module: "LOGS",
    residence: "Pine Ridge",
    user: "Emma Wilson",
    activity: "Daily Care Log Completed",
  },
];

export interface ResidenceStatusEntry {
  id: string;
  name: string;
  address: string;
  alertCount?: number;
  clients: {
    used: number;
    total: number;
    statusLabel: string;
    statusVariant: TagVariant;
  };
  staff: {
    used: number;
    total: number;
    statusLabel: string;
    statusVariant: TagVariant;
  };
}

export const RESIDENCE_STATUS: ResidenceStatusEntry[] = [
  {
    id: "res-oak-haven",
    name: "Oak Haven",
    address: "124 North Blvd, Suite 10",
    alertCount: 1,
    clients: { used: 8, total: 10, statusLabel: "Stable", statusVariant: "success" },
    staff: { used: 3, total: 3, statusLabel: "Full", statusVariant: "success" },
  },
  {
    id: "res-sunrise",
    name: "Sunrise House",
    address: "44 Sunset Avenue",
    clients: { used: 12, total: 12, statusLabel: "Full", statusVariant: "info" },
    staff: { used: 4, total: 4, statusLabel: "Full", statusVariant: "success" },
  },
  {
    id: "res-maple-ridge",
    name: "Maple Grove",
    address: "2901 Maple Way",
    clients: { used: 5, total: 10, statusLabel: "Open", statusVariant: "cyan" },
    staff: { used: 2, total: 4, statusLabel: "Low", statusVariant: "warning" },
  },
];
