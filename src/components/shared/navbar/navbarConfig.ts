import type { NotificationItem } from "@/components/shared/NotificationsPopover";

export type PortalId = "admin" | "tenant";

export interface NavbarUser {
  name: string;
  role: string;
  initials: string;
}

export const NAVBAR_USERS: Record<PortalId, NavbarUser> = {
  tenant: { name: "Aisha Johnson", role: "Administrator", initials: "AJ" },
  admin: { name: "Chidi Nwosu", role: "Super Admin", initials: "CN" },
};

export const TENANT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "t-1",
    initials: "IN",
    title: "New incident reported (Maple House)",
    description: "Sarah Whitfield logged a fall incident for Room 204.",
    time: "12 minutes ago",
    unread: true,
  },
  {
    id: "t-2",
    initials: "TR",
    title: "Training overdue — 13 staff",
    description: "Medication Safety Training has 13 staff past the due date.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "t-3",
    initials: "SH",
    title: "Shift swap request pending",
    description: "Marcus Lee requested to swap Friday evening shift.",
    time: "5 hours ago",
    unread: true,
  },
  {
    id: "t-4",
    initials: "MD",
    title: "Missed medication round flagged",
    description: "Cedar Court evening dose round was not signed off in time.",
    time: "Yesterday",
    unread: false,
  },
];

export const ADMIN_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "a-1",
    initials: "TS",
    title: "New tenant signed up (Titan Solutions)",
    description: "A new customer workspace was provisioned.",
    time: "5 hours ago",
    unread: true,
  },
  {
    id: "a-2",
    initials: "BI",
    title: "Invoice #INV-3021 payment failed",
    description: "Billing retry is scheduled for tomorrow.",
    time: "6 hours ago",
    unread: true,
  },
  {
    id: "a-3",
    initials: "TK",
    title: "New reply on ticket (TKT-2026-22869)",
    description: "Support agent responded to the customer's message.",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "a-4",
    initials: "SY",
    title: "Scheduled maintenance completed",
    description: "All systems are back to normal operation.",
    time: "3 days ago",
    unread: false,
  },
];

export const NAVBAR_NOTIFICATIONS: Record<PortalId, NotificationItem[]> = {
  tenant: TENANT_NOTIFICATIONS,
  admin: ADMIN_NOTIFICATIONS,
};

export const NAVBAR_SETTINGS_HREF: Record<PortalId, string> = {
  tenant: "/dashboard/settings",
  admin: "/admin/settings",
};

export const NAVBAR_SEARCH_PLACEHOLDER: Record<PortalId, string> = {
  tenant: "Search residents, staff, tasks...",
  admin: "Search tenants, tickets, settings...",
};
