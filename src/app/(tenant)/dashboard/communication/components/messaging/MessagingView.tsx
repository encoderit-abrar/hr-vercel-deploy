"use client";

import { useState } from "react";

import { CONVERSATIONS, type Conversation, type ConversationMessage } from "../../data";
import ConversationDetailsPanel from "./ConversationDetailsPanel";
import ConversationListPanel from "./ConversationListPanel";
import MessageThreadPanel from "./MessageThreadPanel";

export default function MessagingView() {
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id);
  const [detailsOpen, setDetailsOpen] = useState(true);

  const activeConversation = conversations.find((c) => c.id === activeId) ?? conversations[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)));
  };

  const handleSendMessage = (conversationId: string, message: ConversationMessage) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, message], lastMessagePreview: message.content, lastMessageAt: message.timestamp }
          : c,
      ),
    );
  };

  return (
    <div className="flex flex-col items-stretch gap-4 lg:h-[calc(100vh-260px)] lg:min-h-[560px] lg:flex-row">
      <ConversationListPanel conversations={conversations} activeId={activeId} onSelect={handleSelect} />

      <MessageThreadPanel
        conversation={activeConversation}
        onSendMessage={handleSendMessage}
        onToggleDetails={() => setDetailsOpen((open) => !open)}
        detailsOpen={detailsOpen}
      />

      {detailsOpen && <ConversationDetailsPanel conversation={activeConversation} />}
    </div>
  );
}
