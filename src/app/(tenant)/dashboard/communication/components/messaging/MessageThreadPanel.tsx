"use client";

import { PanelRight, Send, Users } from "lucide-react";
import { useState } from "react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import { CURRENT_ADMIN_NAME, type Conversation, type ConversationMessage } from "../../data";
import AdminMonitoringBanner from "./AdminMonitoringBanner";
import MessageBubble from "./MessageBubble";

export interface MessageThreadPanelProps {
  conversation: Conversation;
  onSendMessage: (conversationId: string, message: ConversationMessage) => void;
  onToggleDetails: () => void;
  detailsOpen: boolean;
}

export default function MessageThreadPanel({ conversation, onSendMessage, onToggleDetails, detailsOpen }: MessageThreadPanelProps) {
  const [draft, setDraft] = useState("");

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    onSendMessage(conversation.id, {
      id: `m-${Date.now()}`,
      senderName: CURRENT_ADMIN_NAME,
      senderInitials: "AJ",
      isAdmin: true,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      content: text,
    });
    setDraft("");
  };

  return (
    <Card padding="p-0" className="min-h-0 flex-1 gap-0 overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-c-eee p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[11px] font-bold text-secondary">
            {conversation.type === "Group" ? <Users size={16} /> : conversation.avatarInitials}
          </span>
          <div className="flex flex-col">
            <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{conversation.name}</span>
            <span className="font-outfit text-[11px] text-muted-foreground">{conversation.subtitle}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleDetails}
          aria-label="Toggle conversation details"
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-[8px] transition-colors",
            detailsOpen ? "bg-secondary/10 text-secondary" : "text-muted-foreground hover:bg-muted",
          )}
        >
          <PanelRight size={16} />
        </button>
      </div>

      <AdminMonitoringBanner adminName={CURRENT_ADMIN_NAME} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
        {conversation.messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>

      <div className="flex flex-col gap-1.5 border-t border-c-eee p-3">
        <p className="text-center font-outfit text-[10.5px] text-muted-foreground">
          Visible to all participants · Activity is recorded in Communication Logs
        </p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type a message..."
            className="h-[42px] flex-1 rounded-[10px] border border-border bg-card px-3.5 font-outfit text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring"
          />
          <button
            type="button"
            onClick={handleSend}
            aria-label="Send message"
            className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-secondary text-white transition-colors hover:bg-secondary/90"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-center font-outfit text-[10px] text-muted-foreground">
          Messages are stored securely and included in communication logs.
        </p>
      </div>
    </Card>
  );
}
