import { Eye } from "lucide-react";

export default function AdminMonitoringBanner({ adminName }: { adminName: string }) {
  return (
    <div className="mx-4 mt-4 flex items-center gap-3 rounded-[13px] border border-[#D6E2EF] bg-[#EDF3F9] px-3.5 py-3 dark:border-[#1f2c3f] dark:bg-[#16202e]">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground">
        <Eye size={14} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="font-outfit text-[12.5px] font-semibold text-primary">
          {adminName} (Administrator) is monitoring this conversation
        </p>
        <p className="font-outfit text-[11px] text-info">
          Visible to all participants · Activity is recorded in Communication Logs
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="relative flex size-2 rounded-full bg-success">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
        </span>
        <span className="font-outfit text-[11px] font-bold text-success">Live</span>
      </div>
    </div>
  );
}
