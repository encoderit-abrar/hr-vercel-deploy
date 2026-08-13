import { FileText, Plus, Video } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { ContentItemType, TrainingCourse } from "../../data";
import { CONTENT_STATUS_VARIANT } from "../../trainingFormOptions";

const TYPE_ICON: Record<ContentItemType, typeof Video> = {
  Video: Video,
  PDF: FileText,
  Document: FileText,
};

export default function ContentTab({ course }: { course: TrainingCourse }) {
  return (
    <Card padding="p-5" className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Course Content</h3>
          <p className="font-outfit text-[12px] text-muted-foreground">Videos, documents and reading materials in this training</p>
        </div>
        <Button type="button" variant="admin-outline">
          <Plus size={15} />
          Add Content
        </Button>
      </div>

      {course.content.length === 0 ? (
        <p className="py-8 text-center font-outfit text-[13px] text-muted-foreground">No content added to this course yet.</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {course.content.map((item) => {
            const Icon = TYPE_ICON[item.type];
            return (
              <div key={item.id} className="flex items-center gap-3 rounded-[10px] border border-c-eee p-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
                  <Icon size={17} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">{item.title}</span>
                  <span className="font-outfit text-[11.5px] text-muted-foreground">{item.meta}</span>
                </div>
                <Tags variant={CONTENT_STATUS_VARIANT[item.status]} size="sm">
                  {item.status}
                </Tags>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
