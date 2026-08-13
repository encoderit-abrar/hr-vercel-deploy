import { z } from "zod";

import type { ComplianceIssue, IssueStatus } from "./data";
import { LINKABLE_RECORDS } from "./complianceFormOptions";

const linkedRecordSchema = z.object({
  recordId: z.string(),
  type: z.string(),
  label: z.string(),
});

export const complianceFindingFormSchema = z.object({
  // Step 1 — Finding Details
  category: z.string().min(1, "Finding category is required"),
  residence: z.string().min(1, "Residence is required"),
  clientId: z.string().optional(),
  clientName: z.string().optional(),
  staffIds: z.array(z.string()).optional(),
  sourceRecordType: z.string().min(1, "Related record type is required"),
  sourceRecordId: z.string().min(1, "Related record is required"),
  issueOrigin: z.string().min(1, "Issue origin is required"),
  severity: z.enum(["Low", "Medium", "High", "Critical"]),
  riskContext: z.string().min(1, "Risk context is required"),
  description: z.string().min(1, "Issue description is required").max(2000),

  // Step 2 — Record Source
  linkedRecords: z.array(linkedRecordSchema),

  // Step 3 — Corrective Action
  correctiveActionDescription: z.string().optional(),
  assignedToId: z.string().optional(),
  assignedToName: z.string().optional(),
  correctiveActionDueDate: z.string().optional(),
  priority: z.enum(["Low", "Medium", "High", "Critical"]).optional(),
  autoCreateTask: z.boolean(),

  // Step 4 — Evidence & Review
  evidenceFiles: z.custom<File[]>().optional(),
  reviewerId: z.string().optional(),
  reviewerName: z.string().optional(),
  reviewDue: z.string().optional(),
  reviewStatus: z.enum(["Open", "In Progress", "Resolved", "Closed"]),
  completionNotes: z.string().optional(),
});

export type ComplianceFindingFormValues = z.infer<typeof complianceFindingFormSchema>;
export type LinkedRecordValue = z.infer<typeof linkedRecordSchema>;

export interface EvidenceFileEntry {
  name: string;
  size: string;
  uploadedBy: string;
}

export interface AuditTimelineEntry {
  action: string;
  timestamp: string;
}

/** The full read-only record behind a resolved/in-progress finding — a superset of the editable form values plus display-only fields (evidence metadata, audit trail, resolution stage) that the wizard doesn't directly edit. */
export interface ComplianceFindingRecord extends ComplianceFindingFormValues {
  findingId: string;
  staffNames: string[];
  sourceRecordLabel: string;
  assignedToRole: string;
  correctiveActionStatus: "Open" | "In Progress" | "Completed";
  reviewerRole: string;
  reviewSignedOffDate: string;
  evidenceFilesSnapshot: EvidenceFileEntry[];
  auditTimeline: AuditTimelineEntry[];
  resolutionStage: IssueStatus;
  createdDate: string;
  lastUpdatedLabel: string;
}

export function createEmptyComplianceFindingFormValues(): ComplianceFindingFormValues {
  return {
    category: "",
    residence: "",
    clientId: "",
    clientName: "",
    staffIds: [],
    sourceRecordType: "",
    sourceRecordId: "",
    issueOrigin: "",
    severity: "Medium",
    riskContext: "",
    description: "",

    linkedRecords: [],

    correctiveActionDescription: "",
    assignedToId: "",
    assignedToName: "",
    correctiveActionDueDate: "",
    priority: undefined,
    autoCreateTask: true,

    evidenceFiles: [],
    reviewerId: "",
    reviewerName: "",
    reviewDue: "",
    reviewStatus: "Open",
    completionNotes: "",
  };
}

/** Always returns a full record — synthesizes reasonable defaults from the flat table row when no rich `details` snapshot exists yet. */
export function complianceIssueToRecord(issue: ComplianceIssue): ComplianceFindingRecord {
  if (issue.details) return issue.details as ComplianceFindingRecord;

  return {
    ...createEmptyComplianceFindingFormValues(),
    findingId: issue.findingId ?? issue.id,
    category: issue.source,
    residence: issue.residence,
    clientName: issue.person,
    staffNames: [],
    sourceRecordLabel: "",
    severity: issue.severity,
    description: issue.issue,
    correctiveActionDescription: issue.issue,
    assignedToName: issue.assignedTo,
    assignedToRole: "",
    correctiveActionDueDate: issue.dueDate,
    correctiveActionStatus: issue.status === "Resolved" || issue.status === "Closed" ? "Completed" : "Open",
    reviewerName: "",
    reviewerRole: "",
    reviewSignedOffDate: "",
    reviewStatus: issue.status,
    evidenceFilesSnapshot: [],
    auditTimeline: [],
    resolutionStage: issue.status,
    createdDate: "",
    lastUpdatedLabel: "",
  };
}

/** Editable subset for the create/edit wizard — the record type is a superset of form values, so this just narrows the type. */
export function complianceIssueToFormValues(issue: ComplianceIssue): ComplianceFindingFormValues {
  return complianceIssueToRecord(issue);
}

function generateFindingId(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CMP-${new Date().getFullYear()}-${suffix}`;
}

export function formValuesToComplianceIssue(
  values: ComplianceFindingFormValues,
  existing?: ComplianceIssue,
): ComplianceIssue {
  const existingRecord = existing?.details as ComplianceFindingRecord | undefined;

  const record: ComplianceFindingRecord = {
    ...values,
    findingId: existing?.findingId ?? existingRecord?.findingId ?? generateFindingId(),
    staffNames: existingRecord?.staffNames ?? [],
    sourceRecordLabel:
      LINKABLE_RECORDS.find((r) => r.id === values.sourceRecordId)?.label ?? existingRecord?.sourceRecordLabel ?? "",
    assignedToRole: existingRecord?.assignedToRole ?? "",
    correctiveActionStatus: values.reviewStatus === "Resolved" || values.reviewStatus === "Closed" ? "Completed" : "Open",
    reviewerRole: existingRecord?.reviewerRole ?? "",
    reviewSignedOffDate: values.reviewStatus === "Closed" || values.reviewStatus === "Resolved" ? new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : (existingRecord?.reviewSignedOffDate ?? ""),
    evidenceFilesSnapshot: (values.evidenceFiles ?? []).map((file) => ({
      name: file.name,
      size: `${(file.size / 1024).toFixed(0)} KB`,
      uploadedBy: "You",
    })),
    auditTimeline: existingRecord?.auditTimeline ?? [],
    resolutionStage: values.reviewStatus,
    createdDate: existingRecord?.createdDate ?? new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    lastUpdatedLabel: `Last updated ${new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}`,
  };

  return {
    id: existing?.id ?? `iss-${Date.now()}`,
    findingId: record.findingId,
    issue: values.correctiveActionDescription || values.description || "Untitled finding",
    source: values.category,
    residence: values.residence,
    person: values.clientName || "—",
    severity: values.severity,
    dueDate: values.correctiveActionDueDate || existing?.dueDate || "",
    assignedTo: values.assignedToName || "Unassigned",
    status: values.reviewStatus,
    details: record,
  };
}

export function linkedRecordOptionsFor(recordIds: string[]) {
  return LINKABLE_RECORDS.filter((record) => recordIds.includes(record.id));
}
