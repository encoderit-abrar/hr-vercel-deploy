import RichTextEditor, {
  type RichTextEditorHandle,
} from "@/components/shared/RichTextEditor";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Lock, Paperclip, Send, X } from "lucide-react";
import { type RefObject, useRef } from "react";

export interface TicketReplyComposerProps {
  containerRef: RefObject<HTMLDivElement | null>;
  editorRef: RefObject<RichTextEditorHandle | null>;
  isClosed: boolean;
  value: string;
  onChange: (html: string) => void;
  attachments: File[];
  onAddFiles: (files: File[]) => void;
  onRemoveAttachment: (index: number) => void;
  onCancel: () => void;
  onSend: () => void;
  canSend: boolean;
  isSending: boolean;
  className?: string;
}

export default function TicketReplyComposer({
  containerRef,
  editorRef,
  isClosed,
  value,
  onChange,
  attachments,
  onAddFiles,
  onRemoveAttachment,
  onCancel,
  onSend,
  canSend,
  isSending,
  className,
}: TicketReplyComposerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-col gap-3 border-t border-[#EAEEF3] dark:border-border bg-card px-6 py-4 sm:px-7",
        className,
      )}
    >
      {isClosed ? (
        <p className="flex items-center gap-1.5 text-[13px] text-[#94A0AF] dark:text-muted-foreground">
          <Lock size={13} />
          This ticket is closed and the conversation is read-only.
        </p>
      ) : (
        <>
          <span className="text-[14px] font-semibold text-primary">
            Reply
          </span>

          <RichTextEditor
            ref={editorRef}
            value={value}
            onChange={onChange}
            placeholder="Write your reply..."
          />

          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {attachments.map((file, index) => (
                <span
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-1.5 rounded-full border border-[#E1E7EE] dark:border-border bg-[#F7F9FB] dark:bg-muted py-1 pr-1.5 pl-2.5 text-[12px] text-[#54627A] dark:text-muted-foreground"
                >
                  {file.name}
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => onRemoveAttachment(index)}
                    className="flex size-4 items-center justify-center rounded-full hover:bg-[#E1E7EE] dark:hover:bg-border"
                  >
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                onAddFiles(files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-9 items-center gap-1.5 rounded-[10px] border border-[#D9E0E8] dark:border-border px-3.5 text-[13px] font-medium text-[#54627A] dark:text-muted-foreground transition-colors hover:bg-muted"
            >
              <Paperclip size={14} />
              Attach File
            </button>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="admin-outline"
                onClick={onCancel}
                disabled={isSending}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={onSend}
                disabled={!canSend}
              >
                <Send size={14} />
                {isSending ? "Sending…" : "Send Reply"}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
