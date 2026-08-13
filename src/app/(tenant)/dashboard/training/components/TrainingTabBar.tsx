import Link from "next/link";

import { cn } from "@/lib/utils";
import { TRAINING_TAB_IDS, TRAINING_TAB_LABELS, type TrainingTabId } from "../trainingFormOptions";

export default function TrainingTabBar({ trainingId, activeTab }: { trainingId: string; activeTab: TrainingTabId }) {
  return (
    <div className="flex gap-1 overflow-x-auto rounded-[10px] border border-c-eee bg-card p-1.5 [scrollbar-width:thin]">
      {TRAINING_TAB_IDS.map((tab) => (
        <Link
          key={tab}
          href={`/dashboard/training/${trainingId}?tab=${tab}`}
          className={cn(
            "shrink-0 rounded-[8px] px-3.5 py-2 font-outfit text-[12.5px] font-semibold whitespace-nowrap transition-colors",
            activeTab === tab
              ? "bg-secondary text-white"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          {TRAINING_TAB_LABELS[tab]}
        </Link>
      ))}
    </div>
  );
}
