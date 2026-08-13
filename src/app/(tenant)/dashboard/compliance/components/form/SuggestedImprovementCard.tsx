import { Sparkles } from "lucide-react";
import { useState } from "react";

import Tags from "@/components/shared/Tags";
import { SUGGESTED_IMPROVEMENT_TEXT } from "../../complianceFormOptions";

export default function SuggestedImprovementCard({ onAddToPlan }: { onAddToPlan: (text: string) => void }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="flex flex-col gap-2.5 rounded-[14px] border border-[#F3E6D0] bg-[#FEFAF3] p-4 dark:border-[#3b2d17] dark:bg-[#241c0f]">
      <div className="flex items-start gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF7E8] text-[#E9A23B] dark:bg-[#3b2d17] dark:text-[#f5b054]">
          <Sparkles size={14} />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-outfit text-[12.5px] font-bold text-[#A9791F] dark:text-[#f5b054]">
              Suggested Improvement
            </span>
            <Tags variant="warning" size="sm">RECOMMENDED</Tags>
          </div>
          <p className="font-outfit text-[12px] text-[#A98A4A] dark:text-[#c9a35c]">{SUGGESTED_IMPROVEMENT_TEXT}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 pl-[42px]">
        <button
          type="button"
          onClick={() => onAddToPlan(SUGGESTED_IMPROVEMENT_TEXT)}
          className="rounded-[8px] bg-[#E9A23B] px-3 py-1.5 font-outfit text-[11.5px] font-semibold text-white transition-colors hover:bg-[#d9922e]"
        >
          Add to plan
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="rounded-[8px] px-3 py-1.5 font-outfit text-[11.5px] font-semibold text-[#A9791F] transition-colors hover:bg-[#FFF7E8] dark:text-[#f5b054] dark:hover:bg-[#3b2d17]"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
