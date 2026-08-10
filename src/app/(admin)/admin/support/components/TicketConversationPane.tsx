import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import type { Ticket } from "../data";
import TicketMessageBubble from "./TicketMessageBubble";

export interface TicketConversationPaneProps {
  ticket: Ticket;
  className?: string;
}

export default function TicketConversationPane({
  ticket,
  className,
}: TicketConversationPaneProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [ticket.id, ticket.messages.length]);

  return (
    <div className={cn("overflow-y-auto p-6 sm:p-7", className)}>
      <div className="flex flex-col gap-4">
        <div className="flex justify-center">
          <span className="rounded-full bg-card px-3 py-1 text-[11.5px] font-semibold text-[#5A6B80] dark:text-muted-foreground">
            {ticket.createdDate}
          </span>
        </div>

        {ticket.messages.map((message) => (
          <TicketMessageBubble key={message.id} message={message} />
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
