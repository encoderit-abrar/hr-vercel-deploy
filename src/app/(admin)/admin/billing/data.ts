export type InvoicePlan = "Basic" | "Standard" | "Professional" | "Enterprise";
export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Failed";

export interface Invoice {
  id: string;
  invoiceId: string;
  organization: string;
  initials: string;
  plan: InvoicePlan;
  amount: number;
  billingPeriod: string;
  dueDate: string;
  status: InvoiceStatus;
}

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: "1",
    invoiceId: "INV-2024-00128",
    organization: "Acme Corporation",
    initials: "AC",
    plan: "Enterprise",
    amount: 3600,
    billingPeriod: "Jun 12 - Jul 11, 2024",
    dueDate: "Jun 11, 2024",
    status: "Paid",
  },
  {
    id: "2",
    invoiceId: "INV-2024-00131",
    organization: "Globex Industries",
    initials: "GI",
    plan: "Professional",
    amount: 1990,
    billingPeriod: "Jun 9 - Jul 8, 2024",
    dueDate: "Jun 8, 2024",
    status: "Overdue",
  },
  {
    id: "3",
    invoiceId: "INV-2024-00134",
    organization: "Northwind Solutions",
    initials: "NS",
    plan: "Standard",
    amount: 990,
    billingPeriod: "Jun 6 - Jul 5, 2024",
    dueDate: "Jun 5, 2024",
    status: "Pending",
  },
  {
    id: "4",
    invoiceId: "INV-2024-00140",
    organization: "Blue Dart Services",
    initials: "BD",
    plan: "Professional",
    amount: 1990,
    billingPeriod: "Jun 4 - Jul 3, 2024",
    dueDate: "Jun 3, 2024",
    status: "Paid",
  },
  {
    id: "5",
    invoiceId: "INV-2024-00145",
    organization: "TechSphere LLC",
    initials: "TL",
    plan: "Enterprise",
    amount: 3600,
    billingPeriod: "May 31 - Jun 30, 2024",
    dueDate: "May 30, 2024",
    status: "Paid",
  },
  {
    id: "6",
    invoiceId: "INV-2024-00151",
    organization: "Harborview Health",
    initials: "HH",
    plan: "Enterprise",
    amount: 3600,
    billingPeriod: "May 29 - Jun 28, 2024",
    dueDate: "May 28, 2024",
    status: "Failed",
  },
  {
    id: "7",
    invoiceId: "INV-2024-00158",
    organization: "Riverside Care Group",
    initials: "RC",
    plan: "Professional",
    amount: 1990,
    billingPeriod: "May 23 - Jun 22, 2024",
    dueDate: "May 22, 2024",
    status: "Paid",
  },
  {
    id: "8",
    invoiceId: "INV-2024-00163",
    organization: "Summit Partners",
    initials: "SP",
    plan: "Standard",
    amount: 990,
    billingPeriod: "May 16 - Jun 15, 2024",
    dueDate: "May 15, 2024",
    status: "Overdue",
  },
];
