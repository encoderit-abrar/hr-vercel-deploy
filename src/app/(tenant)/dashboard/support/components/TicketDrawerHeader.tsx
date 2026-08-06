import { Button } from "@/components/ui/button";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Lock } from "lucide-react";
import type { Ticket } from "../data";
import { PRIORITY_META, STATUS_META } from "./ticketMeta";

function HeaderPill({
  label,
  bg,
  text,
}: {
  label: string;
  bg: string;
  text: string;
}) {
  return (
    <span
      className="rounded-[7px] px-3 py-1 text-[12.5px] font-semibold"
      style={{ backgroundColor: bg, color: text }}
    >
      {label}
    </span>
  );
}

export interface TicketDrawerHeaderProps {
  ticket: Ticket;
  isClosed: boolean;
  onReplyClick: () => void;
}

export default function TicketDrawerHeader({
  ticket,
  isClosed,
  onReplyClick,
}: TicketDrawerHeaderProps) {
  const statusMeta = STATUS_META[ticket.status];
  const priorityMeta = PRIORITY_META[ticket.priority];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAEEF3] bg-white px-6 py-5 sm:px-7">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-center gap-1.5 text-[13px] text-[#94A0AF]">
          <span>Tickets</span>
          <span className="text-[#C6CFD9]">/</span>
          <span className="text-[#54627A]">Ticket {ticket.ticketId}</span>
        </div>

        <SheetTitle className="font-outfit text-[20px] font-extrabold tracking-[-0.019em] text-primary sm:text-[21px]">
          {ticket.subject}
        </SheetTitle>
        <SheetDescription className="sr-only">
          Conversation and details for ticket {ticket.ticketId}
        </SheetDescription>

        <div className="flex flex-wrap items-center gap-2">
          <HeaderPill
            label={ticket.status}
            bg={statusMeta.bg}
            text={statusMeta.text}
          />
          <HeaderPill
            label={ticket.priority}
            bg={priorityMeta.bg}
            text={priorityMeta.text}
          />
          <HeaderPill label={ticket.organization} bg="#EEF1F8" text="#3B5BA5" />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {!isClosed ? (
          <Button type="button" variant="admin" onClick={onReplyClick}>
            Reply
          </Button>
        ) : (
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#94A0AF]">
            <Lock size={13} />
            This ticket is closed
          </span>
        )}
      </div>
    </div>
  );
}
