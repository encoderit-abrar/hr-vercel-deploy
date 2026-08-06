import { z } from "zod";
import type { Ticket, TicketMessage } from "../data";

export const TICKET_TYPE_OPTIONS = [
  "Account Access",
  "Billing",
  "Medication MAR",
  "Attendance",
  "Payroll",
  "Compliance & Audit",
  "Residences",
  "Technical Issue",
  "Feature Request",
  "Training",
  "Other",
].map((label) => ({ value: label, label }));

export const PRIORITY_FORM_OPTIONS = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
  { value: "Critical", label: "Critical" },
];

export const ticketFormSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  ticketType: z.string().min(1, "Ticket type is required"),
  priority: z.enum(["Low", "Medium", "High", "Critical"]),
  description: z.string().min(1, "Description is required"),
  message: z.string().optional(),
  notes: z.string().optional(),
});

export type TicketFormValues = z.infer<typeof ticketFormSchema>;

export function createEmptyTicketFormValues(): TicketFormValues {
  return {
    subject: "",
    ticketType: "",
    priority: "Low",
    description: "",
    message: "",
    notes: "",
  };
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function ticketToFormValues(ticket: Ticket): TicketFormValues {
  return {
    subject: ticket.subject,
    ticketType: ticket.category,
    priority: ticket.priority,
    description: ticket.messages[0] ? stripHtml(ticket.messages[0].bodyHtml) : "",
    message: "",
    notes: ticket.notes ?? "",
  };
}

function nextTicketId(existing: Ticket[]): string {
  const numbers = existing
    .map((ticket) => Number(ticket.ticketId.replace(/[^0-9]/g, "")))
    .filter((n) => !Number.isNaN(n));
  const max = numbers.length > 0 ? Math.max(...numbers) : 2040;
  return `TKT-${max + 1}`;
}

function formatToday(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formValuesToTicket(
  values: TicketFormValues,
  mode: "create" | "edit",
  attachments: File[],
  existing: Ticket[],
  editingTicket?: Ticket,
): Ticket {
  const today = formatToday();

  if (mode === "edit" && editingTicket) {
    const [firstMessage, ...restMessages] = editingTicket.messages;
    const updatedFirstMessage: TicketMessage = firstMessage
      ? { ...firstMessage, bodyHtml: `<p>${values.description}</p>` }
      : {
          id: `m-${Date.now()}`,
          authorName: editingTicket.contact.name,
          authorInitials: editingTicket.contact.name.slice(0, 2).toUpperCase(),
          authorRole: "Customer",
          timestamp: today,
          bodyHtml: `<p>${values.description}</p>`,
        };

    return {
      ...editingTicket,
      subject: values.subject,
      category: values.ticketType,
      priority: values.priority,
      notes: values.notes,
      updatedDate: today,
      lastUpdate: "Just now",
      messages: [updatedFirstMessage, ...restMessages],
    };
  }

  const contact = {
    name: "Tenant Admin",
    email: "admin@tenant.com",
    phone: "+1 (555) 000-0000",
  };

  const initialMessage: TicketMessage = {
    id: `m-${Date.now()}`,
    authorName: contact.name,
    authorInitials: "TA",
    authorRole: "Customer",
    timestamp: "Just now",
    bodyHtml: `<p>${values.description}</p>`,
    attachments: attachments.map((file, index) => ({
      id: `att-${Date.now()}-${index}`,
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
    })),
  };

  const messages: TicketMessage[] = [initialMessage];
  if (values.message?.trim()) {
    messages.push({
      id: `m-${Date.now()}-note`,
      authorName: contact.name,
      authorInitials: "TA",
      authorRole: "Customer",
      timestamp: "Just now",
      bodyHtml: `<p>${values.message}</p>`,
    });
  }

  return {
    id: crypto.randomUUID(),
    ticketId: nextTicketId(existing),
    organization: existing[0]?.organization ?? "Sunrise Care Group",
    subject: values.subject,
    category: values.ticketType,
    priority: values.priority,
    status: "Open",
    createdDate: today,
    updatedDate: today,
    contact,
    assignee: {
      initials: "—",
      name: "Unassigned",
      department: "Pending Triage",
    },
    lastUpdate: "Just now",
    notes: values.notes,
    messages,
  };
}
