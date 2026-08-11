import { Clock3 } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import type { DueNowItem } from "../data";

export interface DueNowCardProps {
  items: DueNowItem[];
}

export default function DueNowCard({ items }: DueNowCardProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Clock3 size={15} className="text-primary-navy-dark" />
          <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">Due Now</h3>
        </div>
        <Tags variant="warning" size="sm" shape="pill">
          {items.length} pending
        </Tags>
      </div>

      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item.id} className="rounded-[11px] border border-border p-3">
            <div className="flex items-start gap-2">
              <span
                className="mt-1 size-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.dotColor }}
              />
              <span className="min-w-0 truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                {item.medication}
                <span className="font-normal text-muted-foreground"> — {item.residentName}</span>
              </span>
            </div>
            <span className="mt-1 block pl-4 font-outfit text-[12px] text-muted-foreground">
              {item.residence} · {item.time}
            </span>
          </div>
        ))}

        {items.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            Nothing due right now.
          </p>
        )}
      </div>
    </Card>
  );
}
