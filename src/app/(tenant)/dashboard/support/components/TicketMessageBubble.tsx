import { cn } from "@/lib/utils";
import { Download, Paperclip } from "lucide-react";
import type { TicketAttachment, TicketMessage } from "../data";

const ROLE_META: Record<
  TicketMessage["authorRole"],
  { avatarBg: string; accent: string; bubbleBg: string; bubbleBorder: string }
> = {
  Customer: {
    avatarBg: "#F3EEF8",
    accent: "#7A4BA5",
    bubbleBg: "#FFFFFF",
    bubbleBorder: "#E9EDF2",
  },
  "Support Agent": {
    avatarBg: "#EEF3F1",
    accent: "#0E7C7B",
    bubbleBg: "#F1F8F7",
    bubbleBorder: "#CFE6E3",
  },
};

function AttachmentChip({ attachment }: { attachment: TicketAttachment }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[10px] border border-[#EAEEF3] bg-white px-3 py-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[7px] bg-[#F8ECEC] text-[#D06B29]">
        <Paperclip size={14} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-[13px] font-semibold text-primary">
          {attachment.name}
        </p>
        <span className="text-[11px] text-[#98A4B3]">{attachment.size}</span>
      </div>

      <button
        type="button"
        className="ml-auto flex shrink-0 items-center gap-1 text-[12px] font-semibold text-secondary hover:underline"
      >
        <Download size={12} />
        Download
      </button>
    </div>
  );
}

export interface TicketMessageBubbleProps {
  message: TicketMessage;
}

export default function TicketMessageBubble({
  message,
}: TicketMessageBubbleProps) {
  const meta = ROLE_META[message.authorRole];
  const isAgent = message.authorRole === "Support Agent";

  return (
    <div
      className={cn("flex w-full", isAgent ? "justify-end" : "justify-start")}
    >
      <div
        className="flex max-w-[85%] flex-col gap-2.5 rounded-2xl border px-[18px] py-4 sm:max-w-[520px]"
        style={{
          backgroundColor: meta.bubbleBg,
          borderColor: meta.bubbleBorder,
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
            style={{ backgroundColor: meta.avatarBg, color: meta.accent }}
          >
            {message.authorInitials}
          </span>
          <span className="text-[14px] font-semibold text-primary">
            {message.authorName}
          </span>
          <span
            className="rounded-[6px] px-2 py-0.5 text-[11px] font-semibold"
            style={{ backgroundColor: meta.avatarBg, color: meta.accent }}
          >
            {message.authorRole}
          </span>
          <span className="text-[12px] text-[#98A4B3]">
            {message.timestamp}
          </span>
        </div>

        <div
          className="text-[14px] leading-[1.6] text-[#465364] [&_p]:m-0 [&_p+p]:mt-2"
          dangerouslySetInnerHTML={{ __html: message.bodyHtml }}
        />

        {message.attachments?.map((attachment) => (
          <AttachmentChip key={attachment.id} attachment={attachment} />
        ))}
      </div>
    </div>
  );
}
