import { AlertTriangle, CheckCircle2, Clock, FileText, MapPin } from "lucide-react";

import Tags from "@/components/shared/Tags";
import {
  ModalBody,
  ModalBodyContent,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import { Button } from "@/components/ui/button";
import type { TagVariant } from "../../../data";
import type {
  DailyLogCategory,
  DailyLogStatus,
  ResidenceDetail,
} from "../../data";
import ModalStatRow from "../ModalStatRow";
import SidebarAlertList from "../SidebarAlertList";
import Timeline, { TimelineEntry, type TimelineConnectorTone } from "../Timeline";

const CATEGORY_TONE: Record<DailyLogCategory, string> = {
  Care: "bg-[#E4F3F2] text-[#14807B] dark:bg-[#12302f] dark:text-[#2dd4bf]",
  Medication: "bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0]",
  Activity: "bg-[#F1EAFE] text-[#6A4BC7] dark:bg-[#241c3b] dark:text-[#9b85e0]",
  Meal: "bg-[#FBF3E9] text-[#B4791C] dark:bg-[#3b2d17] dark:text-[#f5b054]",
  Clinical: "bg-[#E4F3F2] text-[#14807B] dark:bg-[#12302f] dark:text-[#2dd4bf]",
};

const STATUS_VARIANT: Record<DailyLogStatus, TagVariant> = {
  "Pending Review": "warning",
  Missing: "danger",
  Complete: "success",
};

const STATUS_CONNECTOR: Record<DailyLogStatus, TimelineConnectorTone> = {
  Complete: "green",
  "Pending Review": "amber",
  Missing: "red",
};

export default function DailyLogsTab({ detail }: { detail: ResidenceDetail }) {
  const progress = detail.dailyLogsSidebar.documentationProgress;

  return (
    <ModalBody unstyled className="min-h-0 flex-1">
      <ModalBodyContent>
        <ModalStatRow
          stats={[
            {
              label: "Today's Logs",
              value: detail.dailyLogsStats.todaysLogs,
              icon: <FileText />,
              tone: "blue",
            },
            {
              label: "Completed",
              value: detail.dailyLogsStats.completed,
              icon: <CheckCircle2 />,
              tone: "green",
            },
            {
              label: "Pending Review",
              value: detail.dailyLogsStats.pendingReview,
              icon: <Clock />,
              tone: "amber",
            },
            {
              label: "Incidents",
              value: detail.dailyLogsStats.incidents,
              icon: <AlertTriangle />,
              tone: "red",
            },
          ]}
        />

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">
              Activity Timeline
            </span>
            <Tags variant="cyan" shape="rounded" size="sm">
              {detail.dailyLogs.length} entries
            </Tags>
            <span className="h-px flex-1 bg-border" />
          </div>

          <Timeline>
            {detail.dailyLogs.map((log) => (
              <TimelineEntry
                key={log.id}
                time={log.time}
                categoryLabel={log.category}
                categoryTone={CATEGORY_TONE[log.category]}
                title={log.title}
                avatarInitials={log.staffInitials}
                avatarName={log.staffName}
                detail={log.clientDetail}
                detailIcon={<MapPin size={11} />}
                notes={log.notes}
                status={
                  log.status
                    ? { label: log.status, variant: STATUS_VARIANT[log.status] }
                    : undefined
                }
                connectorTone={log.status ? STATUS_CONNECTOR[log.status] : "green"}
              />
            ))}
          </Timeline>
        </div>
      </ModalBodyContent>

      <ModalBodySidePanel>
        <SidebarAlertList
          title="Important Alerts"
          subtitle={`${detail.dailyLogsSidebar.alerts.length} need attention`}
          items={detail.dailyLogsSidebar.alerts}
        />

        <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
              Documentation Progress
            </span>
            <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">
              {progress.completionPercent}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-secondary"
              style={{ width: `${progress.completionPercent}%` }}
            />
          </div>
          <div className="flex flex-col divide-y divide-border">
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Completed</span>
              <span className="font-semibold text-primary-navy-dark">
                {progress.completedCount} logs
              </span>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Pending Review</span>
              <span className="font-semibold text-primary-navy-dark">
                {progress.pendingCount} logs
              </span>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Missing</span>
              <span className="font-semibold text-primary-navy-dark">
                {progress.missingCount} logs
              </span>
            </div>
          </div>
        </div>

        <Button variant="admin" className="mt-auto w-full">
          Add Daily Log
        </Button>
      </ModalBodySidePanel>
    </ModalBody>
  );
}
