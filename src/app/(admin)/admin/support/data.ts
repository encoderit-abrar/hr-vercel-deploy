export type TicketPriority = "Low" | "Medium" | "High" | "Critical";
export type TicketStatus = "Open" | "In Progress" | "Waiting" | "Closed";

export interface TicketAttachment {
  id: string;
  name: string;
  size: string;
  url?: string;
}

export interface TicketMessage {
  id: string;
  authorName: string;
  authorInitials: string;
  authorRole: "Customer" | "Support Agent";
  timestamp: string;
  bodyHtml: string;
  attachments?: TicketAttachment[];
}

export interface TicketContact {
  name: string;
  email: string;
  phone: string;
}

export interface TicketAssignee {
  initials: string;
  name: string;
  department: string;
}

export interface Ticket {
  id: string;
  ticketId: string;
  organization: string;
  subject: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdDate: string;
  updatedDate: string;
  contact: TicketContact;
  assignee: TicketAssignee;
  lastUpdate: string;
  messages: TicketMessage[];
}

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: "1",
    ticketId: "TKT-000128",
    organization: "Acme Corporation",
    subject: "Unable to invite members",
    category: "Account Access",
    priority: "High",
    status: "Open",
    createdDate: "Apr 29, 2026",
    updatedDate: "Apr 30, 2026",
    contact: {
      name: "Zayn Ahmed",
      email: "zayn@acmecorp.com",
      phone: "+1 (555) 240-1180",
    },
    assignee: {
      initials: "SJ",
      name: "Sarah Johnson",
      department: "Tier 2 Support",
    },
    lastUpdate: "12m ago",
    messages: [
      {
        id: "m1",
        authorName: "Zayn Ahmed",
        authorInitials: "Z",
        authorRole: "Customer",
        timestamp: "2 months ago",
        bodyHtml:
          "<p><strong>Unable to invite members.</strong></p><p>When I try to add a new team member the invite email never arrives and the seat count doesn't update.</p>",
      },
      {
        id: "m2",
        authorName: "Sarah Johnson",
        authorInitials: "SJ",
        authorRole: "Support Agent",
        timestamp: "10:45 AM",
        bodyHtml:
          "<p>Hi Zayn — thanks for reaching out. Can you confirm whether the invited address is already tied to another organization? I'll check our delivery logs too.</p>",
      },
      {
        id: "m3",
        authorName: "Zayn Ahmed",
        authorInitials: "Z",
        authorRole: "Customer",
        timestamp: "10:52 AM",
        bodyHtml:
          "<p>It's a brand new address. Attached our email log export showing the bounce.</p>",
        attachments: [{ id: "a1", name: "error-log.pdf", size: "88 KB" }],
      },
    ],
  },
  {
    id: "2",
    ticketId: "TKT-000127",
    organization: "Globex Industries",
    subject: "Billing invoice shows incorrect amount",
    category: "Billing",
    priority: "Medium",
    status: "In Progress",
    createdDate: "Apr 27, 2026",
    updatedDate: "Apr 30, 2026",
    contact: {
      name: "Priya Nair",
      email: "priya@globex.com",
      phone: "+1 (555) 318-4402",
    },
    assignee: {
      initials: "SJ",
      name: "Sarah Johnson",
      department: "Billing Support",
    },
    lastUpdate: "45m ago",
    messages: [
      {
        id: "m1",
        authorName: "Priya Nair",
        authorInitials: "PN",
        authorRole: "Customer",
        timestamp: "Yesterday",
        bodyHtml:
          "<p>Our last invoice charged for 60 seats but we only have 42 active staff. Can you take a look?</p>",
      },
    ],
  },
  {
    id: "3",
    ticketId: "TKT-000126",
    organization: "Northwind Traders",
    subject: "Request for additional staff seats",
    category: "Account Access",
    priority: "Low",
    status: "Waiting",
    createdDate: "Apr 26, 2026",
    updatedDate: "Apr 29, 2026",
    contact: {
      name: "Miguel Santos",
      email: "miguel@northwindtraders.com",
      phone: "+1 (555) 774-2093",
    },
    assignee: {
      initials: "MC",
      name: "Michael Chen",
      department: "Tier 1 Support",
    },
    lastUpdate: "1h ago",
    messages: [
      {
        id: "m1",
        authorName: "Miguel Santos",
        authorInitials: "MS",
        authorRole: "Customer",
        timestamp: "2 days ago",
        bodyHtml: "<p>We'd like to add 10 more staff seats to our plan.</p>",
      },
    ],
  },
  {
    id: "4",
    ticketId: "TKT-000125",
    organization: "Bluedart Logistics",
    subject: "Payroll export failing for last cycle",
    category: "Payroll",
    priority: "Critical",
    status: "In Progress",
    createdDate: "Apr 25, 2026",
    updatedDate: "Apr 30, 2026",
    contact: {
      name: "James Carter",
      email: "james@bluedartlogistics.com",
      phone: "+1 (555) 902-6631",
    },
    assignee: {
      initials: "EM",
      name: "Elena Martinez",
      department: "Payroll Support",
    },
    lastUpdate: "2h ago",
    messages: [
      {
        id: "m1",
        authorName: "James Carter",
        authorInitials: "JC",
        authorRole: "Customer",
        timestamp: "3h ago",
        bodyHtml:
          "<p>The ADP export has failed for the last two cycles with a timeout error. This is blocking payroll.</p>",
      },
    ],
  },
  {
    id: "5",
    ticketId: "TKT-000124",
    organization: "Techsphere Solutions",
    subject: "Two-factor authentication not sending codes",
    category: "Account Access",
    priority: "High",
    status: "Open",
    createdDate: "Apr 24, 2026",
    updatedDate: "Apr 30, 2026",
    contact: {
      name: "Olivia Brown",
      email: "olivia@techsphere.com",
      phone: "+1 (555) 447-1029",
    },
    assignee: {
      initials: "JC",
      name: "James Carter",
      department: "Tier 2 Support",
    },
    lastUpdate: "3h ago",
    messages: [
      {
        id: "m1",
        authorName: "Olivia Brown",
        authorInitials: "OB",
        authorRole: "Customer",
        timestamp: "4h ago",
        bodyHtml:
          "<p>None of our admins are receiving 2FA codes over SMS since this morning.</p>",
      },
    ],
  },
  {
    id: "6",
    ticketId: "TKT-000123",
    organization: "Acme Corporation",
    subject: "Feature request: bulk client import",
    category: "Feature Request",
    priority: "Low",
    status: "Closed",
    createdDate: "Apr 10, 2026",
    updatedDate: "Apr 12, 2026",
    contact: {
      name: "Zayn Ahmed",
      email: "zayn@acmecorp.com",
      phone: "+1 (555) 240-1180",
    },
    assignee: {
      initials: "OB",
      name: "Olivia Brown",
      department: "Tier 1 Support",
    },
    lastUpdate: "Yesterday",
    messages: [
      {
        id: "m1",
        authorName: "Zayn Ahmed",
        authorInitials: "Z",
        authorRole: "Customer",
        timestamp: "Apr 10, 2026",
        bodyHtml:
          "<p>Would love a CSV import option for adding clients in bulk.</p>",
      },
      {
        id: "m2",
        authorName: "Olivia Brown",
        authorInitials: "OB",
        authorRole: "Support Agent",
        timestamp: "Apr 12, 2026",
        bodyHtml:
          "<p>Thanks for the suggestion — we've passed this along to our product team and closed this ticket for tracking.</p>",
      },
    ],
  },
  {
    id: "7",
    ticketId: "TKT-000122",
    organization: "Northwind Traders",
    subject: "Compliance report export returns 500 error",
    category: "Compliance",
    priority: "Medium",
    status: "Waiting",
    createdDate: "Apr 22, 2026",
    updatedDate: "Apr 29, 2026",
    contact: {
      name: "Miguel Santos",
      email: "miguel@northwindtraders.com",
      phone: "+1 (555) 774-2093",
    },
    assignee: {
      initials: "SJ",
      name: "Sarah Johnson",
      department: "Tier 2 Support",
    },
    lastUpdate: "Yesterday",
    messages: [
      {
        id: "m1",
        authorName: "Miguel Santos",
        authorInitials: "MS",
        authorRole: "Customer",
        timestamp: "Yesterday",
        bodyHtml:
          "<p>Exporting the monthly compliance report keeps failing with a server error.</p>",
      },
    ],
  },
  {
    id: "8",
    ticketId: "TKT-000121",
    organization: "Globex Industries",
    subject: "Cannot reset password for staff account",
    category: "Account Access",
    priority: "High",
    status: "Closed",
    createdDate: "Apr 15, 2026",
    updatedDate: "Apr 17, 2026",
    contact: {
      name: "Priya Nair",
      email: "priya@globex.com",
      phone: "+1 (555) 318-4402",
    },
    assignee: {
      initials: "MC",
      name: "Michael Chen",
      department: "Tier 1 Support",
    },
    lastUpdate: "2 days ago",
    messages: [
      {
        id: "m1",
        authorName: "Priya Nair",
        authorInitials: "PN",
        authorRole: "Customer",
        timestamp: "Apr 15, 2026",
        bodyHtml:
          "<p>The password reset link for one of our staff accounts keeps expiring instantly.</p>",
      },
      {
        id: "m2",
        authorName: "Michael Chen",
        authorInitials: "MC",
        authorRole: "Support Agent",
        timestamp: "Apr 17, 2026",
        bodyHtml:
          "<p>This was resolved on our end — the account's clock skew was causing the token to expire early. Closing this out.</p>",
      },
    ],
  },
];
