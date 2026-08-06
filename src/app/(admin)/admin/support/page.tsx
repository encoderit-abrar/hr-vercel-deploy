"use client";

import PageHeading from "@/components/shared/PageHeading";
import { useState } from "react";
import CloseTicketDialog from "./components/CloseTicketDialog";
import TicketConversationDrawer from "./components/TicketConversationDrawer";
import TicketsTable from "./components/TicketsTable";
import { INITIAL_TICKETS, type Ticket, type TicketMessage } from "./data";

export default function SupportTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    null,
  );
  const [closingTicketId, setClosingTicketId] = useState<string | null>(null);

  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;
  const closingTicket =
    tickets.find((ticket) => ticket.id === closingTicketId) ?? null;

  const handleSendReply = (
    ticketId: string,
    message: { bodyHtml: string; attachments: File[] },
  ) => {
    const reply: TicketMessage = {
      id: `m-${Date.now()}`,
      authorName: "Sarah Johnson",
      authorInitials: "SJ",
      authorRole: "Support Agent",
      timestamp: "Just now",
      bodyHtml: message.bodyHtml,
      attachments: message.attachments.map((file, index) => ({
        id: `att-${Date.now()}-${index}`,
        name: file.name,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      })),
    };

    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              messages: [...ticket.messages, reply],
              lastUpdate: "Just now",
              status: ticket.status === "Open" ? "In Progress" : ticket.status,
            }
          : ticket,
      ),
    );
  };

  const handleConfirmClose = () => {
    if (!closingTicketId) return;
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === closingTicketId
          ? { ...ticket, status: "Closed", lastUpdate: "Just now" }
          : ticket,
      ),
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Support & Tickets" />

      <TicketsTable
        data={tickets}
        onView={(ticket) => setSelectedTicketId(ticket.id)}
        onRequestClose={(ticket) => setClosingTicketId(ticket.id)}
      />

      <TicketConversationDrawer
        ticket={selectedTicket}
        open={selectedTicket !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedTicketId(null);
        }}
        onSendReply={handleSendReply}
        onRequestClose={(ticket) => setClosingTicketId(ticket.id)}
      />

      <CloseTicketDialog
        open={closingTicket !== null}
        onOpenChange={(open) => {
          if (!open) setClosingTicketId(null);
        }}
        onConfirm={handleConfirmClose}
        ticketSubject={closingTicket?.subject}
      />
    </div>
  );
}
