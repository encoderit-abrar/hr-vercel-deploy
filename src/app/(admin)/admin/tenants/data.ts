export type CustomerPlan = "Basic" | "Standard" | "Professional" | "Enterprise";
export type CustomerStatus = "Active" | "Trial" | "Pending" | "Suspended";

export interface Customer {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  tenantId: string;
  plan: CustomerPlan;
  admin: string;
  users: number;
  status: CustomerStatus;
  renewalDate: string;
}

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "1",
    name: "Acme Corporation",
    initials: "AC",
    avatarBg: "bg-primary",
    tenantId: "TEN-000128",
    plan: "Enterprise",
    admin: "Sarah Johnson",
    users: 350,
    status: "Active",
    renewalDate: "Jun 11, 2024",
  },
  {
    id: "2",
    name: "Globex Industries",
    initials: "GI",
    avatarBg: "bg-accent-violet",
    tenantId: "TEN-000131",
    plan: "Professional",
    admin: "Michael Chen",
    users: 120,
    status: "Active",
    renewalDate: "Jun 8, 2024",
  },
  {
    id: "3",
    name: "Northwind Solutions",
    initials: "NS",
    avatarBg: "bg-secondary",
    tenantId: "TEN-000134",
    plan: "Standard",
    admin: "Elena Martinez",
    users: 8,
    status: "Trial",
    renewalDate: "Jun 5, 2024",
  },
  {
    id: "4",
    name: "Blue Dart Services",
    initials: "BD",
    avatarBg: "bg-warning",
    tenantId: "TEN-000140",
    plan: "Professional",
    admin: "James Carter",
    users: 64,
    status: "Active",
    renewalDate: "Jun 3, 2024",
  },
  {
    id: "5",
    name: "TechSphere LLC",
    initials: "TL",
    avatarBg: "bg-info",
    tenantId: "TEN-000145",
    plan: "Enterprise",
    admin: "Olivia Brown",
    users: 210,
    status: "Active",
    renewalDate: "May 30, 2024",
  },
  {
    id: "6",
    name: "Harborview Health",
    initials: "HH",
    avatarBg: "bg-tag-plan-builder",
    tenantId: "TEN-000151",
    plan: "Enterprise",
    admin: "David Kim",
    users: 95,
    status: "Suspended",
    renewalDate: "May 28, 2024",
  },
  {
    id: "7",
    name: "Riverside Care Group",
    initials: "RC",
    avatarBg: "bg-avatar-teal",
    tenantId: "TEN-000158",
    plan: "Professional",
    admin: "Grace Lee",
    users: 47,
    status: "Active",
    renewalDate: "May 22, 2024",
  },
  {
    id: "8",
    name: "Summit Partners",
    initials: "SP",
    avatarBg: "bg-avatar-rose",
    tenantId: "TEN-000163",
    plan: "Standard",
    admin: "Marcus Reed",
    users: 5,
    status: "Suspended",
    renewalDate: "May 15, 2024",
  },
];
