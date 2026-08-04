import BillingInvoicesIcon from "@/components/icons/BillingInvoicesIcon";
import ComplianceSecurityIcon from "@/components/icons/ComplianceSecurityIcon";
import CustomerManagementIcon from "@/components/icons/CustomerManagementIcon";
import DashboardIcon from "@/components/icons/DashboardIcon";
import PlansSubscriptionsIcon from "@/components/icons/PlansSubscriptionsIcon";
import ReportsAnalyticsIcon from "@/components/icons/ReportsAnalyticsIcon";
import RolesPermissionsIcon from "@/components/icons/RolesPermissionsIcon";
import SupportTicketsIcon from "@/components/icons/SupportTicketsIcon";
import SystemSettingsIcon from "@/components/icons/SystemSettingsIcon";
import type { SidebarNavItem } from "@/components/shared/Sidebar";

export const adminNavItems: SidebarNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: DashboardIcon },
  {
    label: "Customer Management",
    href: "/admin/tenants",
    icon: CustomerManagementIcon,
  },
  {
    label: "Plans & Subscriptions",
    href: "/admin/subscriptions",
    icon: PlansSubscriptionsIcon,
  },
  {
    label: "Billing & Invoices",
    href: "/admin/billing",
    icon: BillingInvoicesIcon,
  },
  {
    label: "Roles & Permissions",
    href: "/admin/roles",
    icon: RolesPermissionsIcon,
  },
  {
    label: "Compliance & Security",
    href: "/admin/compliance",
    icon: ComplianceSecurityIcon,
  },
  {
    label: "Support & Tickets",
    href: "/admin/support",
    icon: SupportTicketsIcon,
  },
  {
    label: "Reports & Analytics",
    href: "/admin/reports",
    icon: ReportsAnalyticsIcon,
  },
  {
    label: "System Settings",
    href: "/admin/settings",
    icon: SystemSettingsIcon,
  },
];
