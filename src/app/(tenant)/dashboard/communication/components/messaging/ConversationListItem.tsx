import { Users } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Conversation } from "../../data";

const AVATAR_TONE: Record<Conversation["type"], string> = {
  Direct: "bg-secondary/10 text-secondary",
  Group: "bg-[#EAF0FE] text-[#5A6FD8] dark:bg-[#1e2340] dark:text-[#a89adb]",
  Family: "bg-[#F1EAFE] text-[#7656D6] dark:bg-[#241c3b] dark:text-[#9b85e0]",
};

export default function ConversationListItem({
  conversation,
  active,
  onClick,
}: {
  conversation: Conversation;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors",
        active ? "bg-secondary/10" : "hover:bg-muted/60",
      )}
    >
      <span className={cn("relative flex size-10 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-bold", AVATAR_TONE[conversation.type])}>
        {conversation.type === "Group" ? <Users size={16} /> : conversation.avatarInitials}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">{conversation.name}</span>
          <span className="shrink-0 font-outfit text-[10.5px] text-muted-foreground">{conversation.lastMessageAt}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-outfit text-[11.5px] text-muted-foreground">{conversation.lastMessagePreview}</span>
          {conversation.unreadCount > 0 && (
            <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-secondary font-outfit text-[10px] font-bold text-white">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
