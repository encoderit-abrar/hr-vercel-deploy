"use client";

import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  PlayCircle,
  Sparkles,
  Stethoscope,
  User,
  UtensilsCrossed,
  Users,
  UsersRound,
} from "lucide-react";
import { useState } from "react";

import {
  ModalBody,
  ModalBodyContent,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TagVariant } from "../../../data";
import type {
  ResidenceDetail,
  ScheduleEventCategory,
  ScheduleEventStatus,
} from "../../data";
import ModalStatRow from "../ModalStatRow";
import WeekStrip from "../WeekStrip";

const EVENT_STATUS_VARIANT: Record<ScheduleEventStatus, TagVariant> = {
  Upcoming: "neutral",
  "In Progress": "info",
  "Due Soon": "warning",
  Completed: "success",
};

const EVENT_STATUS_ICON: Record<ScheduleEventStatus, React.ReactNode> = {
  Upcoming: <Clock size={11} />,
  "In Progress": <PlayCircle size={11} />,
  "Due Soon": <Clock size={11} />,
  Completed: <CheckCircle2 size={11} />,
};

const CATEGORY_STYLE: Record<
  ScheduleEventCategory,
  { icon: React.ReactNode; iconWrap: string; accent: string; dot: string }
> = {
  Medication: {
    icon: <Sparkles size={15} />,
    iconWrap: "bg-[#E7F4F4] text-[#0E7C7B] dark:bg-[#12302f] dark:text-[#2dd4bf]",
    accent: "border-l-[#0E7C7B]",
    dot: "bg-[#0E7C7B]",
  },
  Activity: {
    icon: <Sparkles size={15} />,
    iconWrap: "bg-[#F1EAFE] text-[#6A4BC7] dark:bg-[#241c3b] dark:text-[#9b85e0]",
    accent: "border-l-[#6A4BC7]",
    dot: "bg-[#6A4BC7]",
  },
  Visit: {
    icon: <Stethoscope size={15} />,
    iconWrap: "bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0]",
    accent: "border-l-[#2A5DA6]",
    dot: "bg-[#2A5DA6]",
  },
  Meal: {
    icon: <UtensilsCrossed size={15} />,
    iconWrap: "bg-[#FBF3E9] text-[#B4791C] dark:bg-[#3b2d17] dark:text-[#f5b054]",
    accent: "border-l-[#B4791C]",
    dot: "bg-[#B4791C]",
  },
  Handover: {
    icon: <UsersRound size={15} />,
    iconWrap: "bg-[#EAF6F0] text-[#2E8C58] dark:bg-[#132e1f] dark:text-[#4fb97d]",
    accent: "border-l-[#2E8C58]",
    dot: "bg-[#2E8C58]",
  },
};

const EVENTS_SHOWN = 5;

export default function ScheduleTab({ detail }: { detail: ResidenceDetail }) {
  const initialIndex = Math.max(
    detail.scheduleWeek.findIndex((day) => day.events.length > 0),
    0,
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [viewMode, setViewMode] = useState<"day" | "week">("week");
  const selectedDay = detail.scheduleWeek[selectedIndex];
  const visibleEvents = selectedDay.events.slice(0, EVENTS_SHOWN);

  const weekRangeLabel = `${detail.scheduleWeek[0].fullDateLabel.split(", ")[1]} – ${
    detail.scheduleWeek[detail.scheduleWeek.length - 1].dateLabel
  }, 2025`;

  return (
    <ModalBody unstyled className="min-h-0 flex-1">
      <ModalBodyContent>
        <ModalStatRow
          stats={[
            {
              label: "Today's Events",
              value: detail.scheduleStats.todaysEvents,
              icon: <Calendar />,
              tone: "blue",
            },
            {
              label: "Scheduled Activities",
              value: detail.scheduleStats.scheduledActivities,
              icon: <Sparkles />,
              tone: "purple",
            },
            {
              label: "Pending Tasks",
              value: detail.scheduleStats.pendingTasks,
              icon: <Clock />,
              tone: "amber",
            },
            {
              label: "Staff Coverage",
              value: `${detail.scheduleStats.staffCoveragePercent}%`,
              icon: <Users />,
              tone: "green",
            },
          ]}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedIndex((prev) => Math.max(prev - 1, 0))}
              disabled={selectedIndex === 0}
              className="flex size-8 items-center justify-center rounded-[9px] border border-border text-muted-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
              aria-label="Previous day"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
              {weekRangeLabel}
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) =>
                  Math.min(prev + 1, detail.scheduleWeek.length - 1),
                )
              }
              disabled={selectedIndex === detail.scheduleWeek.length - 1}
              className="flex size-8 items-center justify-center rounded-[9px] border border-border text-muted-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
              aria-label="Next day"
            >
              <ChevronRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex(initialIndex)}
              className="rounded-[9px] border border-border px-3 py-1.5 font-outfit text-[12.5px] font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Today
            </button>
          </div>

          <div className="flex items-center gap-1 rounded-[10px] border border-border bg-muted/40 p-1">
            {(["day", "week"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={cn(
                  "rounded-[7px] px-3 py-1.5 font-outfit text-[12px] font-semibold capitalize transition-colors",
                  viewMode === mode
                    ? "bg-card text-primary-navy-dark shadow-[0px_1px_3px_0px_rgba(20,40,70,0.08)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {mode} View
              </button>
            ))}
          </div>
        </div>

        <WeekStrip
          week={detail.scheduleWeek}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
        />

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">
              {selectedDay.fullDateLabel}
            </span>
            <Tags variant="cyan" shape="rounded" size="sm">
              {selectedDay.events.length} event{selectedDay.events.length === 1 ? "" : "s"}
            </Tags>
            <span className="h-px flex-1 bg-border" />
          </div>

          {selectedDay.events.length === 0 ? (
            <p className="font-outfit text-[12.5px] text-muted-foreground">
              No events scheduled for this day.
            </p>
          ) : (
            <>
              <div className="flex flex-col gap-3">
                {visibleEvents.map((event) => {
                  const style = CATEGORY_STYLE[event.category];
                  return (
                    <div key={event.id} className="flex items-stretch gap-3.5">
                      <div className="flex w-[58px] shrink-0 flex-col items-start gap-0.5 pt-3.5">
                        <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">
                          {event.time}
                        </span>
                        <span className="font-outfit text-[10px] font-semibold text-muted-foreground uppercase">
                          {Number(event.time.split(":")[0]) < 12 ? "AM" : "PM"}
                        </span>
                      </div>

                      <div
                        className={cn(
                          "flex flex-1 items-center gap-3.5 rounded-[14px] border border-l-4 border-[#EAEEF2] bg-card p-4 shadow-[0px_1px_3px_0px_rgba(20,40,70,0.04)] dark:border-border",
                          style.accent,
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-[42px] shrink-0 items-center justify-center rounded-[12px]",
                            style.iconWrap,
                          )}
                        >
                          {style.icon}
                        </span>

                        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                          <h4 className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                            {event.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-outfit text-[12px] text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <User size={11} />
                              {event.assignee}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin size={11} />
                              {event.detail}
                            </span>
                          </div>
                        </div>

                        <Tags
                          variant={EVENT_STATUS_VARIANT[event.status]}
                          shape="rounded"
                          size="sm"
                          icon={EVENT_STATUS_ICON[event.status]}
                          className="shrink-0"
                        >
                          {event.status}
                        </Tags>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 border-t border-border pt-3 font-outfit text-[11.5px] text-muted-foreground">
                <Calendar size={12} />
                {selectedDay.fullDateLabel.split(", ")[1]} · {visibleEvents.length} of{" "}
                {selectedDay.events.length} events shown
              </div>
            </>
          )}
        </div>
      </ModalBodyContent>

      <ModalBodySidePanel>
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0] [&_svg]:size-3.5">
            <Clock size={14} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
              Upcoming Schedule
            </span>
            <span className="font-outfit text-[11.5px] text-muted-foreground">
              Next activities today
            </span>
          </div>
        </div>

        {detail.scheduleSidebar.upcoming.length === 0 ? (
          <p className="font-outfit text-[12px] text-muted-foreground">
            Nothing else scheduled today.
          </p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {detail.scheduleSidebar.upcoming.map((item) => {
              const style = CATEGORY_STYLE[item.category];
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-[13px] border border-[#EAEEF2] bg-card px-3.5 py-2.5 shadow-[0px_1px_3px_0px_rgba(20,40,70,0.04)] dark:border-border"
                >
                  <div className="flex shrink-0 flex-col items-center justify-center border-r border-border pr-3">
                    <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">
                      {item.timeLabel}
                    </span>
                    <span className="font-outfit text-[9.5px] font-semibold text-muted-foreground uppercase">
                      {item.periodLabel}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-0.5">
                    <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                      {item.title}
                    </span>
                    <span className="flex items-center gap-1.5 font-outfit text-[11px] text-muted-foreground">
                      <span
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center rounded-[5px] text-[8px] font-bold",
                          style.iconWrap,
                        )}
                      >
                        {item.initials}
                      </span>
                      {item.detail}
                    </span>
                  </div>
                  <span className={cn("size-2 shrink-0 rounded-full", style.dot)} />
                </div>
              );
            })}
          </div>
        )}

        <Button variant="admin" className="mt-auto w-full">
          <CalendarPlus size={15} />
          Create Schedule
        </Button>
      </ModalBodySidePanel>
    </ModalBody>
  );
}
