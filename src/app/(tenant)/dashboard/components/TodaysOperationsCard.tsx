import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import { TODAYS_OPERATIONS } from "../data";

export default function TodaysOperationsCard() {
  return (
    <Card padding="p-5" className="gap-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
          Today&apos;s Operations Overview
        </h3>
        <button
          type="button"
          className="text-[13px] font-semibold text-secondary transition-colors hover:text-secondary-teal-hover"
        >
          Full Analytics
        </button>
      </div>

      <div className="grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {TODAYS_OPERATIONS.map((metric) => (
          <div key={metric.id} className="flex flex-col gap-1.5">
            <span className="font-outfit text-[13px] text-muted-foreground">
              {metric.label}
            </span>
            <div className="flex flex-wrap items-baseline gap-2">
              <span
                className={cn(
                  "font-heading text-[20px] font-bold",
                  metric.valueTone === "critical"
                    ? "text-critical"
                    : metric.valueTone === "warning"
                      ? "text-warning"
                      : "text-primary-navy-dark",
                )}
              >
                {metric.value}
              </span>
              {metric.suffixLabel && (
                <span className="text-[12.5px] text-muted-foreground">
                  {metric.suffixLabel}
                </span>
              )}
              {metric.badge && (
                <Tags variant={metric.badge.variant} size="sm">
                  {metric.badge.label}
                </Tags>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
