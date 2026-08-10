"use client";

import { Button } from "@/components/ui/button";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "@/components/shared/ThemeProvider";
import { Lock } from "lucide-react";
import type { Ticket } from "../data";
import { PRIORITY_META, STATUS_META, type PillMeta } from "./ticketMeta";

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
}

export default function TicketDrawerHeader({
  ticket,
  isClosed,
  onReplyClick,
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
        {!isClosed ? (
          <Button type="button" variant="admin" onClick={onReplyClick}>
            Reply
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
