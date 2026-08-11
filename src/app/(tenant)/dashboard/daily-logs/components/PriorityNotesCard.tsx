import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { PriorityNote, PriorityNoteCategory } from "../data";

const CATEGORY_VARIANT: Record<PriorityNoteCategory, "danger" | "cyan" | "info" | "neutral"> = {
  Medication: "danger",
  "Behavior Alert": "cyan",
  "Care Follow-up": "info",
  General: "neutral",
};

const CATEGORY_DOT: Record<PriorityNoteCategory, string> = {
  Medication: "bg-critical",
  "Behavior Alert": "bg-[#0E7C7B]",
  "Care Follow-up": "bg-[#61758D]",
  General: "bg-muted-foreground",
};

export default function PriorityNotesCard({ notes }: { notes: PriorityNote[] }) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">
        Priority Notes
      </h3>

      <div className="flex flex-col gap-3">
        {notes.map((note) => (
          <div
            key={note.id}
            className="flex flex-col gap-2 rounded-[10px] border border-border bg-card p-3.5"
          >
            <div className="flex items-center gap-2">
              <span className={cn("size-2 shrink-0 rounded-full", CATEGORY_DOT[note.category])} />
              <Tags variant={CATEGORY_VARIANT[note.category]} size="sm" shape="rounded">
                {note.category.toUpperCase()}
              </Tags>
            </div>
            <span className="font-outfit text-[12.5px] text-foreground">{note.text}</span>
          </div>
        ))}

        {notes.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            No priority notes right now.
          </p>
        )}
      </div>
    </Card>
  );
}
