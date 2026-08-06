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
  notes?: string;
  messages: TicketMessage[];
}

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: "1",
    ticketId: "TKT-2048",
    organization: "Sunrise Care Group",
    subject: "Medication MAR not syncing to mobile app",
    category: "Medication MAR",
    priority: "Critical",
    status: "In Progress",
    createdDate: "Jul 25, 2026",
    updatedDate: "Jul 25, 2026",
    contact: {
      name: "Dana Whitfield",
      email: "dana@sunrisecaregroup.com",
      phone: "+1 (555) 402-7731",
    },
    assignee: {
      initials: "SL",
      name: "Sarah Lee",
      department: "Platform Support",
    },
    lastUpdate: "Jul 25, 2026 · 09:42",
    messages: [
      {
        id: "m1",
        authorName: "Dana Whitfield",
        authorInitials: "DW",
        authorRole: "Customer",
        timestamp: "Jul 25, 2026 · 08:50",
        bodyHtml:
          "<p><strong>Medication MAR not syncing to mobile app.</strong></p><p>Staff on the floor logged medication administration this morning but it never appeared on the web dashboard. This is blocking our audit trail.</p>",
      },
      {
        id: "m2",
        authorName: "Sarah Lee",
        authorInitials: "SL",
        authorRole: "Support Agent",
        timestamp: "Jul 25, 2026 · 09:42",
        bodyHtml:
          "<p>Thanks for flagging this — we've identified a sync delay affecting a subset of tenants and are rolling out a fix now. I'll update you as soon as it's confirmed resolved.</p>",
      },
    ],
  },
  {
    id: "2",
    ticketId: "TKT-2047",
    organization: "Riverside Health",
    subject: "Cannot generate monthly payroll report",
    category: "Finance & Payroll",
    priority: "Critical",
    status: "Open",
    createdDate: "Jul 25, 2026",
    updatedDate: "Jul 25, 2026",
    contact: {
      name: "Marcus Bell",
      email: "marcus@riversidehealth.org",
      phone: "+1 (555) 118-4420",
    },
    assignee: {
      initials: "SL",
      name: "Sarah Lee",
      department: "Platform Support",
    },
    lastUpdate: "Jul 25, 2026 · 08:15",
    messages: [
      {
        id: "m1",
        authorName: "Marcus Bell",
        authorInitials: "MB",
        authorRole: "Customer",
        timestamp: "Jul 25, 2026 · 08:15",
        bodyHtml:
          "<p>The payroll export button spins indefinitely and never downloads a file. We need this for our end-of-month run.</p>",
      },
    ],
  },
  {
    id: "3",
    ticketId: "TKT-2046",
    organization: "Meadow View Trust",
    subject: "Unable to add a new residence",
    category: "Residences",
    priority: "Medium",
    status: "Waiting",
    createdDate: "Jul 24, 2026",
    updatedDate: "Jul 24, 2026",
    contact: {
      name: "Elena Ruiz",
      email: "elena@meadowviewtrust.org",
      phone: "+1 (555) 337-9012",
    },
    assignee: {
      initials: "JC",
      name: "James Carter",
      department: "Platform Support",
    },
    lastUpdate: "Jul 24, 2026 · 16:05",
    messages: [
      {
        id: "m1",
        authorName: "Elena Ruiz",
        authorInitials: "ER",
        authorRole: "Customer",
        timestamp: "Jul 24, 2026 · 15:40",
        bodyHtml:
          "<p>The \"Add Residence\" form errors out when I submit it with a Canadian postal code.</p>",
      },
      {
        id: "m2",
        authorName: "James Carter",
        authorInitials: "JC",
        authorRole: "Support Agent",
        timestamp: "Jul 24, 2026 · 16:05",
        bodyHtml:
          "<p>Could you send a screenshot of the exact error message? That'll help us reproduce it on our end.</p>",
      },
    ],
  },
  {
    id: "4",
    ticketId: "TKT-2045",
    organization: "Sunrise Care Group",
    subject: "Staff clock-in GPS verification failing",
    category: "Attendance",
    priority: "High",
    status: "In Progress",
    createdDate: "Jul 23, 2026",
    updatedDate: "Jul 24, 2026",
    contact: {
      name: "Dana Whitfield",
      email: "dana@sunrisecaregroup.com",
      phone: "+1 (555) 402-7731",
    },
    assignee: {
      initials: "SL",
      name: "Sarah Lee",
      department: "Platform Support",
    },
    lastUpdate: "Jul 24, 2026 · 11:20",
    messages: [
      {
        id: "m1",
        authorName: "Dana Whitfield",
        authorInitials: "DW",
        authorRole: "Customer",
        timestamp: "Jul 23, 2026 · 14:12",
        bodyHtml:
          "<p>Several staff can't clock in from the mobile app — it says GPS verification failed even though location services are on.</p>",
      },
    ],
  },
  {
    id: "5",
    ticketId: "TKT-2044",
    organization: "Riverside Health",
    subject: "Request to increase staff seat count",
    category: "Billing",
    priority: "Low",
    status: "Waiting",
    createdDate: "Jul 22, 2026",
    updatedDate: "Jul 22, 2026",
    contact: {
      name: "Marcus Bell",
      email: "marcus@riversidehealth.org",
      phone: "+1 (555) 118-4420",
    },
    assignee: {
      initials: "JC",
      name: "James Carter",
      department: "Platform Support",
    },
    lastUpdate: "Jul 22, 2026 · 09:30",
    messages: [
      {
        id: "m1",
        authorName: "Marcus Bell",
        authorInitials: "MB",
        authorRole: "Customer",
        timestamp: "Jul 22, 2026 · 09:30",
        bodyHtml: "<p>We'd like to add 15 more staff seats to our plan.</p>",
      },
    ],
  },
  {
    id: "6",
    ticketId: "TKT-2043",
    organization: "Meadow View Trust",
    subject: "Incident report PDF export missing photos",
    category: "Compliance & Audit",
    priority: "Medium",
    status: "Closed",
    createdDate: "Jul 18, 2026",
    updatedDate: "Jul 20, 2026",
    contact: {
      name: "Elena Ruiz",
      email: "elena@meadowviewtrust.org",
      phone: "+1 (555) 337-9012",
    },
    assignee: {
      initials: "SL",
      name: "Sarah Lee",
      department: "Platform Support",
    },
    lastUpdate: "Jul 20, 2026",
    messages: [
      {
        id: "m1",
        authorName: "Elena Ruiz",
        authorInitials: "ER",
        authorRole: "Customer",
        timestamp: "Jul 18, 2026",
        bodyHtml:
          "<p>Photos attached to an incident report aren't showing up in the exported PDF.</p>",
      },
      {
        id: "m2",
        authorName: "Sarah Lee",
        authorInitials: "SL",
        authorRole: "Support Agent",
        timestamp: "Jul 20, 2026",
        bodyHtml:
          "<p>This has been fixed and deployed — photos now render correctly in exported reports. Closing this out.</p>",
      },
    ],
  },
  {
    id: "7",
    ticketId: "TKT-2042",
    organization: "Sunrise Care Group",
    subject: "Two-factor codes arriving several minutes late",
    category: "Account Access",
    priority: "High",
    status: "Open",
    createdDate: "Jul 17, 2026",
    updatedDate: "Jul 17, 2026",
    contact: {
      name: "Dana Whitfield",
      email: "dana@sunrisecaregroup.com",
      phone: "+1 (555) 402-7731",
    },
    assignee: {
      initials: "JC",
      name: "James Carter",
      department: "Platform Support",
    },
    lastUpdate: "Jul 17, 2026 · 10:05",
    messages: [
      {
        id: "m1",
        authorName: "Dana Whitfield",
        authorInitials: "DW",
        authorRole: "Customer",
        timestamp: "Jul 17, 2026 · 10:05",
        bodyHtml:
          "<p>Our admin's 2FA SMS codes are taking 5+ minutes to arrive, which is timing out the login attempt.</p>",
      },
    ],
  },
  {
    id: "8",
    ticketId: "TKT-2041",
    organization: "Riverside Health",
    subject: "Training video fails to load on tablets",
    category: "Training",
    priority: "Low",
    status: "Closed",
    createdDate: "Jul 12, 2026",
    updatedDate: "Jul 14, 2026",
    contact: {
      name: "Marcus Bell",
      email: "marcus@riversidehealth.org",
      phone: "+1 (555) 118-4420",
    },
    assignee: {
      initials: "SL",
      name: "Sarah Lee",
      department: "Platform Support",
    },
    lastUpdate: "Jul 14, 2026",
    messages: [
      {
        id: "m1",
        authorName: "Marcus Bell",
        authorInitials: "MB",
        authorRole: "Customer",
        timestamp: "Jul 12, 2026",
        bodyHtml:
          "<p>The orientation training video buffers indefinitely on our staff tablets.</p>",
      },
      {
        id: "m2",
        authorName: "Sarah Lee",
        authorInitials: "SL",
        authorRole: "Support Agent",
        timestamp: "Jul 14, 2026",
        bodyHtml:
          "<p>We've re-encoded the video at a lower bitrate for older devices. Please let us know if it's still an issue.</p>",
      },
    ],
  },
];
