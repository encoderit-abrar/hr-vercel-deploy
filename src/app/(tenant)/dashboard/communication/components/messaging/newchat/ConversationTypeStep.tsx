import { Check, MessageCircle, Users, Heart } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ConversationType } from "../../../data";

const TYPE_OPTIONS: { value: ConversationType; label: string; description: string; icon: typeof MessageCircle }[] = [
  { value: "Direct", label: "Direct", description: "Staff-to-staff messaging", icon: MessageCircle },
  { value: "Group", label: "Group", description: "Residence group chat", icon: Users },
  { value: "Family", label: "Family", description: "Family-to-administrator", icon: Heart },
];

export default function ConversationTypeStep({
  value,
  onChange,
}: {
  value: ConversationType;
  onChange: (type: ConversationType) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">Conversation Type</span>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {TYPE_OPTIONS.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                "relative flex flex-col items-start gap-1.5 rounded-[12px] border p-3 text-left transition-colors",
                isSelected ? "border-secondary bg-secondary/5" : "border-border bg-card hover:bg-muted/40",
              )}
            >
              <span className={cn("flex size-8 items-center justify-center rounded-[9px]", isSelected ? "bg-secondary text-white" : "bg-muted text-muted-foreground")}>
                <option.icon size={15} />
              </span>
              <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{option.label}</span>
              <span className="font-outfit text-[11px] text-muted-foreground">{option.description}</span>
              {isSelected && (
                <span className="absolute top-2.5 right-2.5 flex size-5 items-center justify-center rounded-full bg-secondary text-white">
                  <Check size={12} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
