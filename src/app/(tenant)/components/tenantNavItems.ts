import AnalyticsIcon from "@/components/icons/AnalyticsIcon";
import AppointmentsIcon from "@/components/icons/AppointmentsIcon";
import AttendanceIcon from "@/components/icons/AttendanceIcon";
import CalendarIcon from "@/components/icons/CalendarIcon";
import ClientsIcon from "@/components/icons/ClientsIcon";
import CommunicationIcon from "@/components/icons/CommunicationIcon";
import ComplianceSecurityIcon from "@/components/icons/ComplianceSecurityIcon";
import CustomerManagementIcon from "@/components/icons/CustomerManagementIcon";
import DailyActivityIcon from "@/components/icons/DailyActivityIcon";
import DailyLogsIcon from "@/components/icons/DailyLogsIcon";
import DashboardIcon from "@/components/icons/DashboardIcon";
import DocumentsManagementIcon from "@/components/icons/DocumentsManagementIcon";
import FinancePayrollIcon from "@/components/icons/FinancePayrollIcon";
import IncidentsIcon from "@/components/icons/IncidentsIcon";
import InventoryIcon from "@/components/icons/InventoryIcon";
import MedicationIcon from "@/components/icons/MedicationIcon";
import ResidencesIcon from "@/components/icons/ResidencesIcon";
import StaffIcon from "@/components/icons/StaffIcon";
import SupportTicketsIcon from "@/components/icons/SupportTicketsIcon";
import SystemSettingsIcon from "@/components/icons/SystemSettingsIcon";
import TaskManagementIcon from "@/components/icons/TaskManagementIcon";
import TrainingIcon from "@/components/icons/TrainingIcon";
import type { SidebarNavItem } from "@/components/shared/Sidebar";

export const tenantNavItems: SidebarNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: DashboardIcon },
  {
    label: "Residences",
    href: "/dashboard/residences",
    icon: ResidencesIcon,
  },
  { label: "Clients", href: "/dashboard/clients", icon: ClientsIcon },
  { label: "Staff", href: "/dashboard/staff", icon: StaffIcon },
  {
    label: "Scheduling",
    href: "/dashboard/scheduling",
    icon: CalendarIcon,
  },
  {
    label: "Attendance",
    href: "/dashboard/attendance",
    icon: AttendanceIcon,
  },
  {
    label: "Daily Logs",
    href: "/dashboard/daily-logs",
    icon: DailyLogsIcon,
  },
  { label: "Incidents", href: "/dashboard/incidents", icon: IncidentsIcon },
  {
    label: "Medication MAR",
    href: "/dashboard/medication",
    icon: MedicationIcon,
  },
  { label: "Inventory", href: "/dashboard/inventory", icon: InventoryIcon },
  {
    label: "Users",
    href: "/dashboard/users",
    icon: CustomerManagementIcon,
  },
  {
    label: "Reports & Analytics",
    href: "/dashboard/reports",
    icon: AnalyticsIcon,
  },
  {
    label: "Compliance & Audit",
    href: "/dashboard/compliance",
    icon: ComplianceSecurityIcon,
  },
  {
    label: "Task Management",
    href: "/dashboard/tasks",
    icon: TaskManagementIcon,
  },
  {
    label: "Daily Activity",
    href: "/dashboard/daily-activity",
    icon: DailyActivityIcon,
  },
  {
    label: "Finance & Payroll",
    href: "/dashboard/finance",
    icon: FinancePayrollIcon,
  },
  {
    label: "Documents Management",
    href: "/dashboard/documents",
    icon: DocumentsManagementIcon,
  },
  {
    label: "Appointments",
    href: "/dashboard/appointments",
    icon: AppointmentsIcon,
  },
  { label: "Training", href: "/dashboard/training", icon: TrainingIcon },
  {
    label: "Support & Tickets",
    href: "/dashboard/support",
    icon: SupportTicketsIcon,
  },
  {
    label: "Communication",
    href: "/dashboard/communication",
    icon: CommunicationIcon,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: SystemSettingsIcon,
  },
];
