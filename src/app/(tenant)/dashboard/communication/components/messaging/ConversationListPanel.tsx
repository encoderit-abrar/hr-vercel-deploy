"use client";

import { SquarePen } from "lucide-react";
import { useMemo, useState } from "react";

import Card from "@/components/shared/Card";
import SearchField from "@/components/shared/form/SearchField";
import SegmentedField from "@/components/shared/form/SegmentedField";
import { CONVERSATION_FILTER_OPTIONS } from "../../communicationFormOptions";
import type { Conversation } from "../../data";
import ConversationListItem from "./ConversationListItem";

export interface ConversationListPanelProps {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  onNewConversation: () => void;
}

export default function ConversationListPanel({
  conversations,
  activeId,
  onSelect,
  onNewConversation,
}: ConversationListPanelProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Conversation["type"]>("all");

  const unreadTotal = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return conversations.filter((c) => {
      const matchesFilter = filter === "all" || c.type === filter;
      const matchesQuery =
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.subtitle.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [conversations, search, filter]);

  return (
    <Card
      padding="p-4"
      className="w-full min-h-0 shrink-0 gap-3 lg:h-full lg:w-[320px]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">
            Conversations
          </h3>
          <p className="font-outfit text-[11.5px] text-muted-foreground">
            {conversations.length} active threads · {unreadTotal} unread
          </p>
        </div>
        <button
          type="button"
          onClick={onNewConversation}
          aria-label="Start new conversation"
          title="Start new conversation"
          className="flex size-8 shrink-0 items-center justify-center rounded-[9px] text-secondary transition-colors hover:bg-secondary/10"
        >
          <SquarePen size={16} />
        </button>
      </div>

      <SearchField
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search conversations, staff, families..."
        containerClassName="flex-0"
      />

      <SegmentedField
        options={CONVERSATION_FILTER_OPTIONS}
        value={filter}
        onChange={(v) => setFilter(v as typeof filter)}
      />

      <div className="flex max-h-[420px] min-h-0 flex-1 flex-col gap-1 overflow-y-auto lg:max-h-none">
        {filtered.length === 0 ? (
          <p className="py-8 text-center font-outfit text-[12.5px] text-muted-foreground">
            No conversations found.
          </p>
        ) : (
          filtered.map((conversation) => (
            <ConversationListItem
              key={conversation.id}
              conversation={conversation}
              active={conversation.id === activeId}
              onClick={() => onSelect(conversation.id)}
            />
          ))
        )}
      </div>
    </Card>
  );
}
