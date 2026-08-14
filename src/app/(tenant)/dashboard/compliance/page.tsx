"use client";

import {
  CalendarRange,
  FileStack,
  Pill,
  Plus,
  ScrollText,
  ShieldAlert,
  Users,
} from "lucide-react";
import { useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import AuditLogCard from "./components/AuditLogCard";
import AuditReadinessSummaryCard from "./components/AuditReadinessSummaryCard";
import ComplianceIssuesTable from "./components/ComplianceIssuesTable";
import ComplianceSourceBreakdownCard from "./components/ComplianceSourceBreakdownCard";
import ComplianceStatCards from "./components/ComplianceStatCards";
import CorrectiveActionsPanel from "./components/CorrectiveActionsPanel";
import ComplianceFindingDetailModal from "./components/detail/ComplianceFindingDetailModal";
import ComplianceFindingFormModal from "./components/form/ComplianceFindingFormModal";
import MiniComplianceCard from "./components/MiniComplianceCard";
import ReportsExportsCard from "./components/ReportsExportsCard";
import RiskTrendCard from "./components/RiskTrendCard";
import UpcomingAuditsCard from "./components/UpcomingAuditsCard";
import {
  AUDIT_DOMAIN_READINESS,
  AUDIT_LOG,
  CLIENT_FILE_ROWS,
  COMPLIANCE_ISSUES,
  COMPLIANCE_REPORTS,
  COMPLIANCE_SOURCE_BREAKDOWN,
  COMPLIANCE_STATS,
  CORRECTIVE_ACTIONS,
  CORRECTIVE_ACTIONS_TOTAL,
  CURRENT_RISK_INDEX,
  INCIDENT_FOLLOWUP_ROWS,
  MEDICATION_COMPLIANCE_ROWS,
  POLICY_COMPLIANCE_ROWS,
  REPORTING_PERIOD,
  RISK_TREND,
  RISK_TREND_CHANGE,
  STAFF_COMPLIANCE_ROWS,
  TOTAL_COMPLIANCE_ISSUES,
  UPCOMING_AUDITS,
  type ComplianceIssue,
  type CorrectiveAction,
} from "./data";
import {
  complianceIssueToFormValues,
  createEmptyComplianceFindingFormValues,
  formValuesToComplianceIssue,
  type ComplianceFindingFormValues,
} from "./complianceFindingSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: ComplianceFindingFormValues;
  editingIssue?: ComplianceIssue;
}

export default function CompliancePage() {
  const [issues, setIssues] = useState<ComplianceIssue[]>(COMPLIANCE_ISSUES);
  const [correctiveActions, setCorrectiveActions] =
    useState<CorrectiveAction[]>(CORRECTIVE_ACTIONS);
  const [viewingIssue, setViewingIssue] = useState<ComplianceIssue | null>(
    null,
  );
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  const openCreate = () => {
    setFormModal({
      mode: "create",
      defaultValues: createEmptyComplianceFindingFormValues(),
    });
  };

  const openEdit = (issue: ComplianceIssue) => {
    setFormModal({
      mode: "edit",
      defaultValues: complianceIssueToFormValues(issue),
      editingIssue: issue,
    });
  };

  const handleSave = (
    values: ComplianceFindingFormValues,
    existing?: ComplianceIssue,
  ) => {
    const updated = formValuesToComplianceIssue(values, existing);
    setIssues((prev) =>
      existing
        ? prev.map((entry) => (entry.id === existing.id ? updated : entry))
        : [updated, ...prev],
    );
  };

  const pushCorrectiveTask = (
    values: ComplianceFindingFormValues,
    existing?: ComplianceIssue,
  ) => {
    setCorrectiveActions((prev) => [
      {
        id: `ca-${Date.now()}`,
        action:
          values.correctiveActionDescription || "Untitled corrective action",
        relatedIssue: values.description || existing?.issue || "",
        owner: values.assignedToName || "Unassigned",
        dueDate: values.correctiveActionDueDate
          ? `Due ${values.correctiveActionDueDate}`
          : "No due date",
        progressPercent: 0,
        status: "Open",
      },
      ...prev,
    ]);
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Compliance & Audit" wrap>
        <Button
          variant="admin-outline"
          className="text-muted-foreground"
          disabled
        >
          <CalendarRange size={16} />
          {REPORTING_PERIOD}
        </Button>
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Add Issue
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export Report
        </Button>
      </PageHeading>

      <ComplianceStatCards stats={COMPLIANCE_STATS} />

      <div className="flex flex-col items-stretch gap-[15px] lg:flex-row">
        <AuditReadinessSummaryCard
          score={COMPLIANCE_STATS.auditReadinessScore}
          domains={AUDIT_DOMAIN_READINESS}
          onViewChecklist={() => {}}
        />
        <ComplianceSourceBreakdownCard
          sources={COMPLIANCE_SOURCE_BREAKDOWN}
          total={TOTAL_COMPLIANCE_ISSUES}
          onViewAllIssues={() => {}}
        />
        <RiskTrendCard
          currentIndex={CURRENT_RISK_INDEX}
          change={RISK_TREND_CHANGE}
          points={RISK_TREND}
          onViewFullReport={() => {}}
        />
      </div>

      <div className="flex flex-col items-stretch gap-[15px] lg:flex-row">
        <MiniComplianceCard
          icon={Users}
          title="Staff Compliance"
          rows={STAFF_COMPLIANCE_ROWS}
          linkLabel="View Staff Compliance"
          onViewMore={() => {}}
        />
        <MiniComplianceCard
          icon={FileStack}
          title="Client File Completeness"
          rows={CLIENT_FILE_ROWS}
          linkLabel="Review Client Files"
          onViewMore={() => {}}
        />
        <MiniComplianceCard
          icon={ShieldAlert}
          title="Incident Follow-up"
          rows={INCIDENT_FOLLOWUP_ROWS}
          linkLabel="View Incidents"
          onViewMore={() => {}}
        />
        <MiniComplianceCard
          icon={Pill}
          title="Medication Compliance"
          rows={MEDICATION_COMPLIANCE_ROWS}
          linkLabel="View MAR Compliance"
          onViewMore={() => {}}
        />
        <MiniComplianceCard
          icon={ScrollText}
          title="Policy & Document Compliance"
          rows={POLICY_COMPLIANCE_ROWS}
          linkLabel="Manage Documents"
          onViewMore={() => {}}
        />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-[15px] lg:grid-cols-[1.75fr_1fr]">
        <ComplianceIssuesTable data={issues} onView={setViewingIssue} />
        <CorrectiveActionsPanel
          actions={correctiveActions}
          totalCount={CORRECTIVE_ACTIONS_TOTAL}
          onViewAll={() => {}}
        />
      </div>

      <div className="flex flex-col items-stretch gap-[15px] lg:flex-row">
        <UpcomingAuditsCard audits={UPCOMING_AUDITS} onViewAll={() => {}} />
        <ReportsExportsCard
          reports={COMPLIANCE_REPORTS}
          onViewAll={() => {}}
          onDownload={() => {}}
        />
        <AuditLogCard entries={AUDIT_LOG} />
      </div>

      <ComplianceFindingDetailModal
        issue={viewingIssue}
        onOpenChange={(open) => {
          if (!open) setViewingIssue(null);
        }}
        onEdit={(issue) => {
          setViewingIssue(null);
          openEdit(issue);
        }}
        onCreateTask={(issue) =>
          pushCorrectiveTask(complianceIssueToFormValues(issue), issue)
        }
      />

      <ComplianceFindingFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={
          formModal?.defaultValues ?? createEmptyComplianceFindingFormValues()
        }
        editingIssue={formModal?.editingIssue}
        onSave={handleSave}
        onCreateCorrectiveTask={pushCorrectiveTask}
      />
    </div>
  );
}
