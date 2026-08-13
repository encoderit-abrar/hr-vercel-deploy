import { Sparkles } from "lucide-react";

import type { TaskPersonOption } from "../../taskFormOptions";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface SuggestedAssigneeCardProps {
  person: TaskPersonOption;
  alreadyAdded: boolean;
  onAdd: (person: TaskPersonOption) => void;
}

export default function SuggestedAssigneeCard({ person, alreadyAdded, onAdd }: SuggestedAssigneeCardProps) {
  if (alreadyAdded) return null;

  return (
    <button
      type="button"
      onClick={() => onAdd(person)}
      className="flex items-center gap-3 rounded-[12px] border border-secondary bg-secondary/5 p-3 text-left transition-colors hover:bg-secondary/10"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/15 font-outfit text-[12px] font-bold text-secondary">
        {initialsOf(person.name)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{person.name}</span>
        <span className="font-outfit text-[11.5px] text-muted-foreground">{person.subtitle}</span>
      </div>
      <Sparkles size={15} className="shrink-0 text-secondary" />
    </button>
  );
}
