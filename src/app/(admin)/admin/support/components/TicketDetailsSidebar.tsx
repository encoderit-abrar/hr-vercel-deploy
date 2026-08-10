import { cn } from "@/lib/utils";
import type { Ticket } from "../data";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[12.5px] text-[#94A0AF] dark:text-muted-foreground">{label}</span>
      <span className="text-[13px] font-medium text-[#465364] dark:text-foreground">{value}</span>
    </div>
  );
}

export interface TicketDetailsSidebarProps {
  ticket: Ticket;
  className?: string;
}

export default function TicketDetailsSidebar({
  ticket,
  className,
}: TicketDetailsSidebarProps) {
  return (
    <div className={cn("overflow-y-auto bg-card p-6 sm:p-7", className)}>
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-3 rounded-[14px] border border-[#E9EDF2] dark:border-border bg-card p-4">
          <h4 className="font-heading text-[14px] font-semibold text-primary">
            Ticket Details
          </h4>
          <div className="flex flex-col gap-2.5">
            <InfoRow label="Ticket ID" value={ticket.ticketId} />
            <InfoRow label="Created" value={ticket.createdDate} />
            <InfoRow label="Updated" value={ticket.updatedDate} />
            <InfoRow label="Category" value={ticket.category} />
            <InfoRow label="Priority" value={ticket.priority} />
            <InfoRow label="Status" value={ticket.status} />
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-[14px] border border-[#E9EDF2] dark:border-border bg-card p-4">
          <h4 className="font-heading text-[14px] font-semibold text-primary">
            Customer Details
          </h4>
          <div className="flex flex-col gap-2.5">
            <InfoRow label="Organization" value={ticket.organization} />
            <InfoRow label="Contact" value={ticket.contact.name} />
            <InfoRow label="Email" value={ticket.contact.email} />
            <InfoRow label="Phone" value={ticket.contact.phone} />
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-[14px] border border-[#E9EDF2] dark:border-border bg-card p-4">
          <h4 className="font-heading text-[14px] font-semibold text-primary">
            Assignment
          </h4>
          <div className="flex flex-col gap-2.5">
            <InfoRow label="Agent" value={ticket.assignee.name} />
            <InfoRow label="Department" value={ticket.assignee.department} />
          </div>
        </div>
      </div>
    </div>
  );
}
