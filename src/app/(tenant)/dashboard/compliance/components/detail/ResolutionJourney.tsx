import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { IssueStatus } from "../../data";

const STAGES: IssueStatus[] = ["Open", "In Progress", "Resolved", "Closed"];

export interface ResolutionJourneyProps {
  currentStage: IssueStatus;
  lastUpdatedLabel: string;
}

export default function ResolutionJourney({ currentStage, lastUpdatedLabel }: ResolutionJourneyProps) {
  const currentIndex = STAGES.indexOf(currentStage);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-stretch gap-2">
        {STAGES.map((stage, index) => {
          const isDone = index <= currentIndex;
          return (
            <div key={stage} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full items-center">
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full font-outfit text-[11px] font-bold",
                    isDone ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  {isDone ? <Check size={12} /> : index + 1}
                </span>
                {index < STAGES.length - 1 && (
                  <span className={cn("h-[2px] flex-1", index < currentIndex ? "bg-secondary" : "bg-muted")} />
                )}
              </div>
              <span
                className={cn(
                  "font-outfit text-[11.5px] font-semibold",
                  isDone ? "text-primary-navy-dark" : "text-muted-foreground",
                )}
              >
                {stage}
              </span>
            </div>
          );
        })}
      </div>
      {lastUpdatedLabel && (
        <span className="font-outfit text-[11.5px] text-muted-foreground">{lastUpdatedLabel}</span>
      )}
    </div>
  );
}
