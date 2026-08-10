"use client";

import {
  Calendar,
  CalendarPlus,
  FilePlus,
  FileText,
  LayoutGrid,
  Pencil,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalTabs, {
  type ModalTabItem,
} from "@/components/shared/modal/ModalTabs";
import { Button } from "@/components/ui/button";
import { getResidenceDetail, type ResidenceDetail } from "../data";
import ResidenceFormModal from "./form/ResidenceFormModal";
import ResidenceModalHeader from "./ResidenceModalHeader";
import ClientsTab from "./tabs/ClientsTab";
import DailyLogsTab from "./tabs/DailyLogsTab";
import OverviewTab from "./tabs/OverviewTab";
import ScheduleTab from "./tabs/ScheduleTab";
import StaffTab from "./tabs/StaffTab";

export interface ResidenceDetailModalProps {
  residenceId: string | null;
  onOpenChange: (open: boolean) => void;
}

const FOOTER_ACTIONS: Record<
  string,
  { label: string; icon: React.ReactNode; showEdit: boolean }
> = {
  overview: { label: "Admit Client", icon: <UserPlus size={15} />, showEdit: true },
  clients: { label: "Admit Client", icon: <UserPlus size={15} />, showEdit: true },
  staff: { label: "Add Staff", icon: <UserPlus size={15} />, showEdit: false },
  schedule: { label: "Create Schedule", icon: <CalendarPlus size={15} />, showEdit: false },
  "daily-logs": { label: "Add Daily Log", icon: <FilePlus size={15} />, showEdit: false },
};

function TabLabel({ label, count }: { label: string; count?: number }) {
  return (
    <span className="flex items-center gap-1.5">
      {label}
      {count !== undefined && (
        <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10.5px] font-semibold text-muted-foreground group-data-active:bg-secondary/15 group-data-active:text-secondary">
          {count}
        </span>
      )}
    </span>
  );
}

export default function ResidenceDetailModal({
  residenceId,
  onOpenChange,
}: ResidenceDetailModalProps) {
  const open = residenceId !== null;
  const [detail, setDetail] = useState<ResidenceDetail | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    if (!residenceId) return;

    let cancelled = false;

    getResidenceDetail(residenceId).then((result) => {
      if (cancelled) return;
      setDetail(result ?? null);
    });

    return () => {
      cancelled = true;
    };
  }, [residenceId]);

  const loading = open && detail?.id !== residenceId;
  const footerAction = FOOTER_ACTIONS[activeTab] ?? FOOTER_ACTIONS.overview;

  const tabs: ModalTabItem[] = detail
    ? [
        {
          value: "overview",
          label: <TabLabel label="Overview" />,
          icon: <LayoutGrid size={14} />,
          content: <OverviewTab detail={detail} />,
        },
        {
          value: "clients",
          label: <TabLabel label="Clients" count={detail.clients.length} />,
          icon: <Users size={14} />,
          content: <ClientsTab detail={detail} />,
        },
        {
          value: "staff",
          label: <TabLabel label="Staff" count={detail.staff.length} />,
          icon: <UserCog size={14} />,
          content: <StaffTab detail={detail} />,
        },
        {
          value: "schedule",
          label: <TabLabel label="Schedule" />,
          icon: <Calendar size={14} />,
          content: <ScheduleTab detail={detail} />,
        },
        {
          value: "daily-logs",
          label: (
            <TabLabel
              label="Daily Logs"
              count={detail.dailyLogsStats.todaysLogs}
            />
          ),
          icon: <FileText size={14} />,
          content: <DailyLogsTab detail={detail} />,
        },
      ]
    : [];

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      size="2xl"
      tall
      className="sm:max-w-[1180px]"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        {!detail || loading ? (
          <div className="flex flex-1 items-center justify-center p-10">
            <span className="font-outfit text-[13.5px] text-muted-foreground">
              {loading ? "Loading residence details…" : "Residence not found."}
            </span>
          </div>
        ) : (
          <>
            <ResidenceModalHeader detail={detail} />

            <ModalTabs
              items={tabs}
              value={activeTab}
              onValueChange={setActiveTab}
              className="min-h-0 flex-1 flex-col"
              listClassName="min-h-12 shrink-0 px-4 sm:px-6"
              contentClassName="flex min-h-0 flex-1 flex-col pt-0"
            />

            <ModalFooter
              left={detail.lastUpdatedLabel}
              right={
                <>
                  <Button
                    type="button"
                    variant="admin-outline"
                    onClick={() => onOpenChange(false)}
                  >
                    Close
                  </Button>
                  {footerAction.showEdit && (
                    <Button
                      type="button"
                      variant="admin-outline"
                      onClick={() => setEditOpen(true)}
                    >
                      <Pencil size={15} />
                      Edit Residence
                    </Button>
                  )}
                  <Button type="button" variant="admin">
                    {footerAction.icon}
                    {footerAction.label}
                  </Button>
                </>
              }
            />
          </>
        )}
      </div>

      {detail && (
        <ResidenceFormModal
          open={editOpen}
          onOpenChange={setEditOpen}
          mode="edit"
          residence={detail}
          onSubmitResidence={() => setEditOpen(false)}
        />
      )}
    </Modal>
  );
}
