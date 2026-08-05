import PageHeading from "@/components/shared/PageHeading";
import AccessMonitoringCard from "./components/AccessMonitoringCard";
import AuditLogsChartCard from "./components/AuditLogsChartCard";
import AuditLogTable from "./components/AuditLogTable";
import { INITIAL_AUDIT_LOGS } from "./data";

export default function ComplianceSecurityPage() {
  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Compliance & Security" />

      <div className="flex min-w-0 flex-col gap-[15px] lg:flex-row">
        <AuditLogsChartCard />
        <AccessMonitoringCard />
      </div>

      <AuditLogTable data={INITIAL_AUDIT_LOGS} />
    </div>
  );
}
