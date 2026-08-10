"use client";

import type { RichTextEditorHandle } from "@/components/shared/RichTextEditor";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useMemo, useRef, useState } from "react";
import type { Ticket } from "../data";
import TicketConversationPane from "./TicketConversationPane";
import TicketDetailsSidebar from "./TicketDetailsSidebar";
import TicketDrawerHeader from "./TicketDrawerHeader";
import TicketReplyComposer from "./TicketReplyComposer";

type MobileTab = "reply" | "details";

export interface TicketConversationDrawerProps {
  ticket: Ticket | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSendReply: (
    ticketId: string,
    message: { bodyHtml: string; attachments: File[] },
  ) => void | Promise<void>;
  onRequestClose: (ticket: Ticket) => void;
}

export default function TicketConversationDrawer({
  ticket,
  open,
  onOpenChange,
  onSendReply,
  onRequestClose,
}: TicketConversationDrawerProps) {
  const [replyHtml, setReplyHtml] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>("reply");
  const [lastTicketId, setLastTicketId] = useState(ticket?.id);
  const composerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<RichTextEditorHandle>(null);

  if (ticket?.id !== lastTicketId) {
    setLastTicketId(ticket?.id);
    setMobileTab("reply");
  }

  const isClosed = ticket?.status === "Closed";
  const canSend = useMemo(
    () => replyHtml.trim().length > 0 && !isSending,
    [replyHtml, isSending],
  );

  const resetComposer = () => {
    setReplyHtml("");
    setAttachments([]);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) resetComposer();
    onOpenChange(next);
  };

  const handleReplyClick = () => {
    setMobileTab("reply");
    composerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    editorRef.current?.focus();
  };

  const handleAddFiles = (files: File[]) => {
    setAttachments((prev) => [...prev, ...files]);
  };

  const handleRemoveAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSend = async () => {
    if (!ticket || !canSend) return;
    setIsSending(true);
    try {
      await onSendReply(ticket.id, { bodyHtml: replyHtml, attachments });
      resetComposer();
    } finally {
      setIsSending(false);
    }
  };

  if (!ticket) return null;

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="gap-0 bg-[#F7F9FB] dark:bg-muted p-0"
        style={{
          width: "min(97vw, 1066px)",
          maxWidth: "min(97vw, 1066px)",
        }}
      >
        <div className="flex h-full min-h-0 flex-col">
          <TicketDrawerHeader
            ticket={ticket}
            isClosed={isClosed}
            onReplyClick={handleReplyClick}
            onRequestClose={onRequestClose}
          />

          <div className="flex items-center gap-5 border-b border-[#EAEEF3] dark:border-border bg-card px-6 sm:px-7 lg:hidden">
            {(["reply", "details"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMobileTab(tab)}
                className={cn(
                  "border-b-2 py-3 font-outfit text-[13.5px] font-semibold capitalize transition-colors",
                  mobileTab === tab
                    ? "border-secondary text-secondary"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_300px]">
            <TicketConversationPane
              ticket={ticket}
              className={cn(
                "min-h-0 flex-1",
                mobileTab !== "reply" && "hidden",
                "lg:block lg:h-full",
              )}
            />
            <TicketDetailsSidebar
              ticket={ticket}
              className={cn(
                "min-h-0 flex-1",
                mobileTab !== "details" && "hidden",
                "lg:block lg:h-full",
              )}
            />
          </div>

          <TicketReplyComposer
            containerRef={composerRef}
            editorRef={editorRef}
            isClosed={isClosed}
            value={replyHtml}
            onChange={setReplyHtml}
            attachments={attachments}
            onAddFiles={handleAddFiles}
            onRemoveAttachment={handleRemoveAttachment}
            onCancel={resetComposer}
            onSend={handleSend}
            canSend={canSend}
            isSending={isSending}
            className={cn(mobileTab !== "reply" && "hidden", "lg:flex")}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
