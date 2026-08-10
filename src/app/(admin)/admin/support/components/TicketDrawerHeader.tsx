"use client";

import { Button } from "@/components/ui/button";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "@/components/shared/ThemeProvider";
import { Lock } from "lucide-react";
import type { Ticket, TicketPriority, TicketStatus } from "../data";

type PillMeta = { bg: string; text: string; darkBg: string; darkText: string };

const STATUS_META: Record<TicketStatus, PillMeta> = {
  Open: { bg: "#E4F3EC", text: "#2E9E7B", darkBg: "#132e1f", darkText: "#4fb97d" },
  "In Progress": {
    bg: "#EEF3F8",
    text: "#61758D",
    darkBg: "#1a2332",
    darkText: "#8e9eaf",
  },
  Waiting: { bg: "#E7F4F4", text: "#0E7C7B", darkBg: "#12302f", darkText: "#2dd4bf" },
  Closed: { bg: "#F4F5F7", text: "#5A6B80", darkBg: "#1a2332", darkText: "#8e9eaf" },
};

const PRIORITY_META: Record<TicketPriority, PillMeta> = {
  Low: { bg: "#EEF3F8", text: "#61758D", darkBg: "#1a2332", darkText: "#8e9eaf" },
  Medium: { bg: "#FBF3E8", text: "#C98A2B", darkBg: "#3b2d17", darkText: "#f5b054" },
  High: { bg: "#E9F5EE", text: "#3FA66D", darkBg: "#132e1f", darkText: "#4fb97d" },
  Critical: { bg: "#FBEAEA", text: "#D64545", darkBg: "#3b1b1b", darkText: "#e85d5d" },
};

const ORG_PILL_META: PillMeta = {
  bg: "#EEF1F8",
  text: "#3B5BA5",
  darkBg: "#1e2340",
  darkText: "#6f93d6",
};

function HeaderPill({
  label,
  meta,
  isDark,
}: {
  label: string;
  meta: PillMeta;
  isDark: boolean;
}) {
  return (
    <span
      className="rounded-[7px] px-3 py-1 text-[12.5px] font-semibold"
      style={{
        backgroundColor: isDark ? meta.darkBg : meta.bg,
        color: isDark ? meta.darkText : meta.text,
      }}
    >
      {label}
    </span>
  );
}

export interface TicketDrawerHeaderProps {
  ticket: Ticket;
  isClosed: boolean;
  onReplyClick: () => void;
  onRequestClose: (ticket: Ticket) => void;
}

export default function TicketDrawerHeader({
  ticket,
  isClosed,
  onReplyClick,
  onRequestClose,
}: TicketDrawerHeaderProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const statusMeta = STATUS_META[ticket.status];
  const priorityMeta = PRIORITY_META[ticket.priority];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAEEF3] dark:border-border bg-card px-6 py-5 sm:px-7">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-center gap-1.5 text-[13px] text-[#94A0AF] dark:text-muted-foreground">
          <span>Tickets</span>
          <span className="text-[#C6CFD9] dark:text-muted-foreground">/</span>
          <span className="text-[#54627A] dark:text-foreground">Ticket {ticket.ticketId}</span>
        </div>

        <SheetTitle className="font-outfit text-[20px] font-extrabold tracking-[-0.019em] text-primary sm:text-[21px]">
          {ticket.subject}
        </SheetTitle>
        <SheetDescription className="sr-only">
          Conversation and details for ticket {ticket.ticketId}
        </SheetDescription>

        <div className="flex flex-wrap items-center gap-2">
          <HeaderPill label={ticket.status} meta={statusMeta} isDark={isDark} />
          <HeaderPill label={ticket.priority} meta={priorityMeta} isDark={isDark} />
          <HeaderPill
            label={ticket.organization}
            meta={ORG_PILL_META}
            isDark={isDark}
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {!isClosed && (
          <Button type="button" variant="admin" onClick={onReplyClick}>
            Reply
          </Button>
        )}
        {!isClosed ? (
          <Button
            type="button"
            variant="admin-outline"
            onClick={() => onRequestClose(ticket)}
          >
            Close Ticket
          </Button>
        ) : (
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#94A0AF] dark:text-muted-foreground">
            <Lock size={13} />
            This ticket is closed
          </span>
        )}
      </div>
    </div>
  );
}
