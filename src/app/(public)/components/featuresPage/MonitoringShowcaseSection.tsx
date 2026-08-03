import WidthContainer from "@/components/shared/WidthContainer";
import { cn } from "@/lib/utils";
import SectionHeading from "../homePage/common/SectionHeading";

const statusStyles = {
  critical: "bg-critical-bg text-critical",
  warning: "bg-warning-bg text-warning-strong",
  success: "bg-success-bg text-success-strong",
  info: "bg-info-bg text-info",
} as const;

const dotStyles = {
  critical: "bg-critical",
  warning: "bg-warning",
  success: "bg-success",
  info: "bg-info",
} as const;

const tasks = [
  {
    title: "Evening medication round — Unit A",
    meta: "Due 18:00 · 24 residents",
    status: "Overdue",
    variant: "critical",
  },
  {
    title: "Manual handling training",
    meta: "4 staff · renews in 12 days",
    status: "Expiring",
    variant: "warning",
  },
  {
    title: "Daily logs — Unit B",
    meta: "24 of 24 completed",
    status: "Complete",
    variant: "success",
  },
  {
    title: "Care plan reviews",
    meta: "2 residents scheduled this week",
    status: "Upcoming",
    variant: "info",
  },
] as const;

export default function MonitoringShowcaseSection() {
  return (
    <section className="bg-[#F7F9FB] py-14 lg:py-[88px]">
      <WidthContainer className="flex flex-col items-center gap-10 lg:gap-[52px]">
        <SectionHeading
          tag="Live monitoring"
          title="See status at a glance"
          subtitle="Every record carries a clear, colour-coded status so your team always knows what's handled and what needs a second look."
          titleClassName="text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]"
          subtitleClassName="text-[16px] leading-[25.6px] sm:text-[18px] sm:leading-[28.8px]"
        />

        <div className="w-full max-w-[900px] rounded-5xl border border-border bg-white p-2 pb-1 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)]">
          <div className="flex items-center justify-between border-b border-border px-[18px] pt-4 pb-3">
            <span className="font-outfit text-[16px] leading-[25.6px] font-semibold text-primary-navy-dark">
              Today&apos;s task board
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1">
              <span className="size-[7px] rounded-full bg-success" />
              <span className="text-[12px] leading-[19.2px] font-bold tracking-[0.017em] text-success-strong">
                Live
              </span>
            </span>
          </div>

          {tasks.map((task, index) => (
            <div
              key={task.title}
              className={cn(
                "flex flex-wrap items-center justify-between gap-2 px-[18px] py-4",
                index !== tasks.length - 1 && "border-b border-border",
              )}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-manrope text-[14.5px] leading-[23.2px] font-semibold text-primary-navy-dark sm:text-[16px] sm:leading-[25.6px]">
                  {task.title}
                </span>
                <span className="font-manrope text-[13px] leading-[20.8px] text-muted-foreground">
                  {task.meta}
                </span>
              </div>

              <span
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1",
                  statusStyles[task.variant],
                )}
              >
                <span
                  className={cn("size-[7px] rounded-full", dotStyles[task.variant])}
                />
                <span className="text-[12px] leading-[19.2px] font-bold tracking-[0.017em]">
                  {task.status}
                </span>
              </span>
            </div>
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
