"use client";

import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import TicketConversationDrawer from "./components/TicketConversationDrawer";
import TicketFormModal from "./components/TicketFormModal";
import TicketsTable from "./components/TicketsTable";
import TicketStatsRow from "./components/TicketStatsRow";
import { INITIAL_TICKETS, type Ticket, type TicketMessage } from "./data";

type ModalState = { mode: "create" } | { mode: "edit"; ticket: Ticket } | null;

export default function SupportTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    null,
  );
  const [modalState, setModalState] = useState<ModalState>(null);
  const [deletingTicketId, setDeletingTicketId] = useState<string | null>(
    null,
  );

  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;
  const deletingTicket =
    tickets.find((ticket) => ticket.id === deletingTicketId) ?? null;

  const handleSendReply = (
    ticketId: string,
    message: { bodyHtml: string; attachments: File[] },
  ) => {
    const reply: TicketMessage = {
      id: `m-${Date.now()}`,
      authorName: "Sarah Lee",
      authorInitials: "SL",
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

  const handleSubmitTicket = (
    ticket: Ticket,
    mode: "create" | "edit",
  ) => {
    setTickets((prev) =>
      mode === "create"
        ? [ticket, ...prev]
        : prev.map((existing) => (existing.id === ticket.id ? ticket : existing)),
    );
  };

  const handleConfirmDelete = () => {
    if (!deletingTicketId) return;
    setTickets((prev) =>
      prev.filter((ticket) => ticket.id !== deletingTicketId),
    );
    if (selectedTicketId === deletingTicketId) setSelectedTicketId(null);
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Support & Tickets">
        <Button
          type="button"
          variant="admin"
          onClick={() => setModalState({ mode: "create" })}
        >
          <Plus size={16} />
          New Ticket
        </Button>
      </PageHeading>

      <TicketStatsRow tickets={tickets} />

      <TicketsTable
        data={tickets}
        onView={(ticket) => setSelectedTicketId(ticket.id)}
        onEdit={(ticket) => setModalState({ mode: "edit", ticket })}
        onRequestDelete={(ticket) => setDeletingTicketId(ticket.id)}
      />

      <TicketConversationDrawer
        ticket={selectedTicket}
        open={selectedTicket !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedTicketId(null);
        }}
        onSendReply={handleSendReply}
      />

      <TicketFormModal
        open={modalState !== null}
        onOpenChange={(open) => {
          if (!open) setModalState(null);
        }}
        mode={modalState?.mode ?? "create"}
        ticket={modalState?.mode === "edit" ? modalState.ticket : undefined}
        allTickets={tickets}
        onSubmitTicket={handleSubmitTicket}
      />

      <ConfirmDialog
        open={deletingTicket !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingTicketId(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingTicket?.ticketId ?? "this ticket"}?`}
        description="This will permanently remove the ticket and its conversation history. This action cannot be undone."
        confirmLabel="Delete"
      />
    </div>
  );
}
