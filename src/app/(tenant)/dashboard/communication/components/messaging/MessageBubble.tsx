import { FileText } from "lucide-react";

import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { ConversationMessage, MessageCategoryTag } from "../../data";

const CATEGORY_VARIANT: Record<MessageCategoryTag, "danger" | "warning"> = {
  "Incident related": "danger",
  "Medication related": "warning",
};

export default function MessageBubble({ message }: { message: ConversationMessage }) {
  return (
    <div className={cn("flex items-start gap-2.5", message.isAdmin && "flex-row-reverse")}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
        {message.senderInitials}
      </span>
      <div className={cn("flex max-w-[75%] flex-col gap-1", message.isAdmin && "items-end")}>
        <div className="flex items-center gap-2">
          <span className="font-outfit text-[11.5px] font-semibold text-primary-navy-dark">{message.senderName}</span>
          <span className="font-outfit text-[10.5px] text-muted-foreground">{message.timestamp}</span>
        </div>

        {message.categoryTag && (
          <Tags variant={CATEGORY_VARIANT[message.categoryTag]} size="sm" className="w-fit">
            {message.categoryTag}
          </Tags>
        )}

        <div
          className={cn(
            "rounded-[12px] px-3.5 py-2.5 font-outfit text-[13px]",
            message.isAdmin ? "bg-secondary text-white" : "bg-muted text-foreground",
          )}
        >
          {message.content}
        </div>

        {message.attachment && (
          <div className="flex items-center gap-2.5 rounded-[10px] border border-border bg-card p-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-muted text-muted-foreground">
              <FileText size={14} />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-outfit text-[12px] font-semibold text-primary-navy-dark">{message.attachment.name}</span>
              <span className="font-outfit text-[10.5px] text-muted-foreground">{message.attachment.meta}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
