"use client";

import { useEffect, useMemo, useState } from "react";

import { AUDIT_STATUS_SUMMARY, COMMUNICATION_LOGS, COMMUNICATION_VELOCITY } from "../../data";
import AuditStatusCard from "./AuditStatusCard";
import CommunicationLogsFilterBar from "./CommunicationLogsFilterBar";
import CommunicationLogsTable from "./CommunicationLogsTable";
import CommunicationVelocityCard from "./CommunicationVelocityCard";

function downloadCsv(rows: typeof COMMUNICATION_LOGS) {
  const header = ["Date/Time", "Sender", "Recipient", "Type", "Content Preview", "Priority", "Status"];
  const lines = rows.map((row) =>
    [row.dateTime, row.sender, row.recipient, row.type, `"${row.contentPreview.replace(/"/g, '""')}"`, row.priority, row.status].join(","),
  );
  const csv = [header.join(","), ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "communication-logs.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export interface CommunicationLogsViewProps {
  registerExport: (fn: () => void) => void;
}

export default function CommunicationLogsView({ registerExport }: CommunicationLogsViewProps) {
  const [residence, setResidence] = useState("all");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [appliedFilters, setAppliedFilters] = useState({ residence: "all", type: "all", status: "all" });

  const filtered = useMemo(() => {
    return COMMUNICATION_LOGS.filter((entry) => {
      const matchesResidence = appliedFilters.residence === "all" || entry.residence === appliedFilters.residence;
      const matchesType = appliedFilters.type === "all" || entry.type === appliedFilters.type;
      const matchesStatus = appliedFilters.status === "all" || entry.status === appliedFilters.status;
      return matchesResidence && matchesType && matchesStatus;
    });
  }, [appliedFilters]);

  useEffect(() => {
    registerExport(() => downloadCsv(filtered));
  }, [registerExport, filtered]);

  return (
    <div className="flex flex-col gap-[15px]">
      <CommunicationLogsFilterBar
        residence={residence}
        onResidenceChange={setResidence}
        type={type}
        onTypeChange={setType}
        status={status}
        onStatusChange={setStatus}
        onApply={() => setAppliedFilters({ residence, type, status })}
      />

      <CommunicationLogsTable data={filtered} />

      <div className="flex flex-col items-stretch gap-[15px] lg:flex-row">
        <CommunicationVelocityCard points={COMMUNICATION_VELOCITY} />
        <AuditStatusCard summary={AUDIT_STATUS_SUMMARY} />
      </div>
    </div>
  );
}
