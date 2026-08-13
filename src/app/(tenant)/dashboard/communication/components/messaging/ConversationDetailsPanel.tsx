import { FileText, ShieldCheck } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import type { Conversation } from "../../data";
import { PRIORITY_VARIANT } from "../../communicationFormOptions";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-c-eee py-2 last:border-b-0">
      <span className="font-outfit text-[11.5px] text-muted-foreground">{label}</span>
      <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{value}</span>
    </div>
  );
}

export default function ConversationDetailsPanel({ conversation }: { conversation: Conversation }) {
  return (
    <Card padding="p-4" className="w-full shrink-0 gap-4 overflow-y-auto lg:h-full lg:w-[280px]">
      <div className="flex flex-col gap-2">
        <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Participants</h3>
        {conversation.participants.map((participant) => (
          <div key={participant.id} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                {participant.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <div className="flex flex-col">
                <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{participant.name}</span>
                <span className="font-outfit text-[10.5px] text-muted-foreground">
                  {participant.isAdminMonitoring ? "Administrator · Monitoring" : participant.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col">
        <DetailRow label="Residence" value={conversation.residence} />
        <DetailRow label="Care Team" value={conversation.careTeam} />
        <div className="flex items-center justify-between gap-2 border-b border-c-eee py-2 last:border-b-0">
          <span className="font-outfit text-[11.5px] text-muted-foreground">Priority</span>
          <Tags variant={PRIORITY_VARIANT[conversation.priority]} size="sm">{conversation.priority}</Tags>
        </div>
      </div>

      {conversation.sharedFiles.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Shared Files</h3>
          {conversation.sharedFiles.map((file) => (
            <div key={file.id} className="flex items-center gap-2.5 rounded-[10px] border border-border p-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-muted text-muted-foreground">
                <FileText size={14} />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-outfit text-[11.5px] font-semibold text-primary-navy-dark">{file.name}</span>
                <span className="font-outfit text-[10.5px] text-muted-foreground">{file.size} · {file.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-1.5 rounded-[10px] bg-muted/40 p-3">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <ShieldCheck size={13} />
          <span className="font-outfit text-[10.5px]">Messages are encrypted and stored securely per compliance policy.</span>
        </div>
        <p className="font-outfit text-[10.5px] text-muted-foreground">
          Conversation archived in Communication Logs · Audit ID #{conversation.auditId}
        </p>
      </div>
    </Card>
  );
}
