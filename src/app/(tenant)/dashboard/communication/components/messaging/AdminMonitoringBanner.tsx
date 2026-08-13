import { Eye } from "lucide-react";

export default function AdminMonitoringBanner({ adminName }: { adminName: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-c-eee bg-[#FFF7E8] px-4 py-2.5 dark:bg-[#3b2d17]">
      <Eye size={14} className="shrink-0 text-warning" />
      <p className="font-outfit text-[12px] font-semibold text-warning">
        {adminName} (Administrator) is monitoring this conversation
      </p>
    </div>
  );
}
