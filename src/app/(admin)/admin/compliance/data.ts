export type AuditResult = "Success" | "Failed";

export interface AuditLogEntry {
  id: string;
  time: string;
  actor: string;
  action: string;
  ipAddress: string;
  result: AuditResult;
}

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "1",
    time: "Jun 11, 2024 10:24 AM",
    actor: "sarah.jones@acme.com",
    action: "Updated user permissions",
    ipAddress: "203.0.113.10",
    result: "Success",
  },
  {
    id: "2",
    time: "Jun 11, 2024 09:52 AM",
    actor: "michael.chen@globex.com",
    action: "Failed login attempt",
    ipAddress: "198.51.100.42",
    result: "Failed",
  },
  {
    id: "3",
    time: "Jun 11, 2024 08:15 AM",
    actor: "System",
    action: "Backup completed",
    ipAddress: "---",
    result: "Success",
  },
  {
    id: "4",
    time: "Jun 10, 2024 06:40 PM",
    actor: "sarah.jones@acme.com",
    action: "Enabled 2FA for user",
    ipAddress: "203.0.113.10",
    result: "Success",
  },
  {
    id: "5",
    time: "Jun 10, 2024 04:22 PM",
    actor: "elena.martinez@northwind.com",
    action: "Exported billing report",
    ipAddress: "192.0.2.77",
    result: "Success",
  },
  {
    id: "6",
    time: "Jun 10, 2024 02:05 PM",
    actor: "james.carter@bluedart.com",
    action: "Deleted staff record",
    ipAddress: "203.0.113.88",
    result: "Failed",
  },
  {
    id: "7",
    time: "Jun 10, 2024 11:30 AM",
    actor: "olivia.brown@techsphere.com",
    action: "Changed role permissions",
    ipAddress: "198.51.100.19",
    result: "Success",
  },
  {
    id: "8",
    time: "Jun 9, 2024 09:18 AM",
    actor: "System",
    action: "Suspicious login blocked",
    ipAddress: "192.0.2.203",
    result: "Failed",
  },
];

export interface AuditCategoryDatum {
  label: string;
  value: number;
  color: string;
}

export const AUDIT_CATEGORY_DATA: AuditCategoryDatum[] = [
  { label: "Login Events", value: 512, color: "var(--avatar-blue)" },
  { label: "User Management", value: 298, color: "var(--avatar-indigo)" },
  { label: "Data Changes", value: 210, color: "var(--avatar-teal)" },
  { label: "Permission Changes", value: 154, color: "var(--avatar-amber)" },
  { label: "System Events", value: 74, color: "var(--avatar-green)" },
];

export const TOTAL_AUDIT_EVENTS = AUDIT_CATEGORY_DATA.reduce(
  (sum, category) => sum + category.value,
  0,
);

export interface AccessMonitoringStat {
  id: string;
  label: string;
  value: string;
  trend?: { direction: "up" | "down"; value: string };
}

export const ACCESS_MONITORING_STATS: AccessMonitoringStat[] = [
  {
    id: "active-sessions",
    label: "Active Sessions",
    value: "248",
    trend: { direction: "up", value: "15.3%" },
  },
  {
    id: "unique-ips",
    label: "Unique IPs (24h)",
    value: "36",
    trend: { direction: "down", value: "8.6%" },
  },
  {
    id: "privileged-accounts",
    label: "Privileged Accounts",
    value: "24",
  },
  {
    id: "inactive-accounts",
    label: "Inactive Accounts (90+ days)",
    value: "18",
  },
];
