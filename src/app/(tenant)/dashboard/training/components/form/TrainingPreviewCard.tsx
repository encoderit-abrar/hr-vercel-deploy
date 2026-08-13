import { GraduationCap } from "lucide-react";

import Tags from "@/components/shared/Tags";
import type { TrainingFormValues } from "../../trainingFormSchema";
import { trainingEstimatedReach } from "../../trainingFormSchema";

export interface TrainingPreviewCardProps {
  values: TrainingFormValues;
  code: string;
}

export default function TrainingPreviewCard({ values, code }: TrainingPreviewCardProps) {
  const reach = trainingEstimatedReach(values);

  return (
    <div className="flex flex-col divide-y divide-border overflow-hidden rounded-[14px] border border-border bg-card">
      <div className="relative flex flex-col gap-1.5 bg-gradient-to-br from-[#1C2E4A] to-[#24406B] p-4 text-white">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-white/14">
          <GraduationCap size={18} />
        </span>
        <span className="font-outfit text-[16px] font-bold">{values.title || "New Training"}</span>
        <span className="font-outfit text-[11.5px] text-white/70">DRAFT · {code}</span>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <span className="font-outfit text-[11.5px] text-muted-foreground">Category</span>
          {values.category ? (
            <Tags variant="cyan" size="sm">{values.category}</Tags>
          ) : (
            <span className="font-outfit text-[12px] text-muted-foreground">Not set</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-outfit text-[11.5px] text-muted-foreground">Type</span>
          <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{values.type}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-outfit text-[11.5px] text-muted-foreground">Status</span>
          <Tags variant="neutral" size="sm">Draft</Tags>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-outfit text-[11.5px] text-muted-foreground">Est. Reach</span>
          <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{reach} staff</span>
        </div>
      </div>
    </div>
  );
}
