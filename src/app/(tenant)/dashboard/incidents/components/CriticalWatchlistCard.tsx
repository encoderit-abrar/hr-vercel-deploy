import { ShieldAlert } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import type { CaseStatus, CriticalWatchlistItem } from "../data";

const STATUS_VARIANT: Record<CaseStatus, "neutral" | "info" | "cyan"> = {
  Draft: "neutral",
  Submitted: "info",
  "Under Investigation": "cyan",
};

export interface CriticalWatchlistCardProps {
  items: CriticalWatchlistItem[];
}

export default function CriticalWatchlistCard({ items }: CriticalWatchlistCardProps) {
  return (
    <Card padding="p-5" className="gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-[10px] bg-critical-bg text-critical">
            <ShieldAlert size={15} />
          </span>
          <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Critical Watchlist</h3>
        </div>
        <Tags variant="danger" size="sm">
          {items.length} Active
        </Tags>
      </div>

      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-1.5 rounded-[10px] border border-border bg-muted/20 p-3"
          >
            <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
              {item.name} — {item.residence}
            </span>
            <Tags variant={STATUS_VARIANT[item.status]} size="sm" className="w-fit">
              {item.status}
            </Tags>
          </div>
        ))}
      </div>
    </Card>
  );
}
