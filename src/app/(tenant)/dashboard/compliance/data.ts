export interface ComplianceStats {
  auditReadinessScore: number;
  missingDocuments: number;
  expiringStaffCerts: number;
  medicationErrors: number;
  openCorrectiveActions: number;
  overdueReviews: number;
}

export const COMPLIANCE_STATS: ComplianceStats = {
  auditReadinessScore: 82,
  missingDocuments: 17,
  expiringStaffCerts: 12,
  medicationErrors: 3,
  openCorrectiveActions: 8,
  overdueReviews: 5,
};

export const REPORTING_PERIOD = "Jan 20, 2023 - Feb 09, 2023";

export interface AuditDomainReadiness {
  domain: string;
  percent: number;
}

export const AUDIT_DOMAIN_READINESS: AuditDomainReadiness[] = [
  { domain: "Documentation", percent: 90 },
  { domain: "Staff Compliance", percent: 78 },
  { domain: "Client Records", percent: 82 },
  { domain: "Medication Records", percent: 75 },
  { domain: "Policies & Procedures", percent: 85 },
  { domain: "Incident Management", percent: 70 },
];

export interface ComplianceSourceBreakdown {
  source: string;
  count: number;
  percent: number;
  color: string;
}

export const COMPLIANCE_SOURCE_BREAKDOWN: ComplianceSourceBreakdown[] = [
  { source: "Staff", count: 28, percent: 29, color: "#2A5DA6" },
  { source: "Client Files", count: 18, percent: 18, color: "#0E7C7B" },
  { source: "Documents", count: 17, percent: 17, color: "#E8A33D" },
  { source: "Incidents", count: 15, percent: 15, color: "#D64545" },
  { source: "MAR", count: 12, percent: 12, color: "#7656D6" },
  { source: "Tasks", count: 8, percent: 8, color: "#5C6B80" },
];

export const TOTAL_COMPLIANCE_ISSUES = COMPLIANCE_SOURCE_BREAKDOWN.reduce((sum, item) => sum + item.count, 0);

export interface RiskTrendPoint {
  label: string;
  index: number;
}

export const RISK_TREND: RiskTrendPoint[] = [
  { label: "Jan", index: 52 },
  { label: "Feb", index: 55 },
  { label: "Mar", index: 58 },
  { label: "Apr", index: 61 },
  { label: "May", index: 64 },
];

export const CURRENT_RISK_INDEX = 64;
export const RISK_TREND_CHANGE = "+12%";

export type ComplianceUrgency = "critical" | "warning" | "info" | "success";

export interface MiniComplianceRow {
  label: string;
  count: number;
  urgency: ComplianceUrgency;
}

export const STAFF_COMPLIANCE_ROWS: MiniComplianceRow[] = [
  { label: "CPR Expiry", count: 4, urgency: "warning" },
  { label: "First Aid Expiry", count: 3, urgency: "warning" },
  { label: "Training Due", count: 6, urgency: "warning" },
  { label: "Criminal Check Due", count: 2, urgency: "warning" },
  { label: "Driver's License Expiry", count: 1, urgency: "info" },
];

export const CLIENT_FILE_ROWS: MiniComplianceRow[] = [
  { label: "Missing Care Plans", count: 4, urgency: "warning" },
  { label: "Missing Assessments", count: 5, urgency: "warning" },
  { label: "Govt. Forms Missing", count: 2, urgency: "warning" },
  { label: "Unsigned Consents", count: 3, urgency: "warning" },
];

export const INCIDENT_FOLLOWUP_ROWS: MiniComplianceRow[] = [
  { label: "High Severity Incidents", count: 3, urgency: "warning" },
  { label: "Pending Investigations", count: 5, urgency: "warning" },
  { label: "Overdue Corrective Actions", count: 4, urgency: "warning" },
];

export const MEDICATION_COMPLIANCE_ROWS: MiniComplianceRow[] = [
  { label: "Missed Doses", count: 2, urgency: "warning" },
  { label: "Medication Refusals", count: 5, urgency: "warning" },
  { label: "Controlled Subst. Discrepancies", count: 1, urgency: "critical" },
  { label: "Med Error Review", count: 3, urgency: "warning" },
];

export const POLICY_COMPLIANCE_ROWS: MiniComplianceRow[] = [
  { label: "Policy Ack. Pending", count: 9, urgency: "warning" },
  { label: "Expiring Documents", count: 3, urgency: "warning" },
  { label: "Missing Required Uploads", count: 5, urgency: "critical" },
];

export type IssueSeverity = "Critical" | "High" | "Medium" | "Low";
export type IssueStatus = "Open" | "In Progress" | "Resolved" | "Closed";

export interface ComplianceIssue {
  id: string;
  findingId?: string;
  issue: string;
  source: string;
  residence: string;
  person: string;
  severity: IssueSeverity;
  dueDate: string;
  assignedTo: string;
  status: IssueStatus;
  /** Full Create/Edit Compliance Finding form snapshot (typed as ComplianceFindingFormValues in complianceFindingSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export const COMPLIANCE_ISSUES: ComplianceIssue[] = [
  {
    id: "iss-1",
    issue: "Care plan missing",
    source: "Client Files",
    residence: "John Doe",
    person: "Sarah Johnson",
    severity: "High",
    dueDate: "May 20, 2024",
    assignedTo: "Sarah Johnson",
    status: "Open",
  },
  {
    id: "iss-2",
    issue: "CPR renewal due",
    source: "Staff",
    residence: "Oakview Residence",
    person: "Lisa Green",
    severity: "Medium",
    dueDate: "May 25, 2024",
    assignedTo: "James Wilson",
    status: "Open",
  },
  {
    id: "iss-3",
    issue: "Medication error follow-up",
    source: "Medication MAR",
    residence: "Maria Smith",
    person: "Linda Brown",
    severity: "High",
    dueDate: "May 18, 2024",
    assignedTo: "Linda Brown",
    status: "In Progress",
  },
  {
    id: "iss-4",
    issue: "Incident investigation pending",
    source: "Incidents",
    residence: "Maple Grove",
    person: "David White",
    severity: "Medium",
    dueDate: "May 22, 2024",
    assignedTo: "Robert Taylor",
    status: "Open",
  },
  {
    id: "iss-5",
    issue: "Policy acknowledgment missing",
    source: "Documents",
    residence: "Evergreen House",
    person: "All Staff",
    severity: "Medium",
    dueDate: "May 28, 2024",
    assignedTo: "James Wilson",
    status: "Open",
  },
  {
    id: "iss-6",
    issue: "Driver license expiring",
    source: "Staff",
    residence: "Mark Thompson",
    person: "James Wilson",
    severity: "Low",
    dueDate: "Jun 10, 2024",
    assignedTo: "James Wilson",
    status: "Open",
  },
  {
    id: "iss-7",
    findingId: "CMP-2026-0048",
    issue: "Staff medication certification lapsed",
    source: "Staff Expiry",
    residence: "Sunrise House",
    person: "Dorothy Mercer",
    severity: "High",
    dueDate: "Jul 23, 2026",
    assignedTo: "Sarah Williams",
    status: "Resolved",
    details: {
      findingId: "CMP-2026-0048",
      category: "Staff Expiry",
      residence: "Sunrise House",
      clientId: "cli-4",
      clientName: "Dorothy Mercer",
      staffIds: ["stf-2", "stf-3"],
      staffNames: ["R. Patel", "M. Lee"],
      sourceRecordType: "Incident",
      sourceRecordId: "rec-1",
      sourceRecordLabel: "INC-2026-0219 · Medication administration delay",
      issueOrigin: "Incident Report Review",
      severity: "High",
      riskContext: "Medication Management & Client Safety",
      description:
        "Two staff medication certifications at Sunrise House lapsed 6 days ago and continued administering the medication round, surfaced against incident INC-2026-0219. This breaches the medication competency policy and creates direct client safety exposure until re-certification is completed.",
      linkedRecords: [
        { recordId: "rec-1", type: "Incident", label: "INC-2026-0219 · Medication administration delay" },
        { recordId: "rec-2", type: "MAR", label: "MAR-2026-0771 · Metformin 500mg evening round" },
        { recordId: "rec-3", type: "Staff Record", label: "STF-0442 · R. Patel — Medication cert expired" },
        { recordId: "rec-4", type: "Staff Record", label: "STF-0518 · M. Lee — Medication cert expired" },
        { recordId: "rec-5", type: "Document", label: "DOC-1120 · Medication Competency Policy v4" },
        { recordId: "rec-6", type: "Training", label: "TRN-3391 · Medication Competency Assessment" },
      ],
      correctiveActionDescription:
        "Suspend the two affected staff from medication rounds and reassign to certified staff. Book re-certification within 5 working days, verify updated certificates on file, and re-audit the medication competency register before clearing the finding.",
      assignedToId: "stf-1",
      assignedToName: "Sarah Williams",
      assignedToRole: "Residence Manager",
      correctiveActionDueDate: "Jul 23, 2026",
      priority: "High",
      autoCreateTask: true,
      correctiveActionStatus: "Completed",
      evidenceFiles: [],
      evidenceFilesSnapshot: [
        { name: "Certification_Renewal_RPatel.pdf", size: "2.4 MB", uploadedBy: "Sarah Williams" },
        { name: "Certification_Renewal_MLee.pdf", size: "148 KB", uploadedBy: "Marcus Reid" },
        { name: "Medication_Competency_Register.pdf", size: "862 KB", uploadedBy: "Sarah Williams" },
      ],
      reviewerId: "rev-1",
      reviewerName: "Grace Ahn",
      reviewerRole: "Compliance Lead",
      reviewDue: "Jul 25, 2026",
      reviewStatus: "Closed",
      reviewSignedOffDate: "Jul 17, 2026",
      completionNotes:
        "Both staff certifications verified as re-issued on Jul 16. Medication competency register re-audited — no further lapses found.",
      auditTimeline: [
        { action: "Assigned to Sarah Williams", timestamp: "Jul 16, 2026 · 09:12" },
        { action: "Evidence Added · 3 files", timestamp: "Jul 16, 2026 · 09:40" },
        { action: "Corrective Action Completed", timestamp: "Jul 16, 2026 · 11:05" },
        { action: "Reviewed & Signed Off", timestamp: "Jul 17, 2026 · 14:20" },
        { action: "Finding Resolved", timestamp: "Jul 17, 2026 · 16:02" },
      ],
      resolutionStage: "Closed",
      createdDate: "Jul 16, 2026",
      lastUpdatedLabel: "Last updated Jul 17, 2026 · 16:05 by Grace Ahn",
    },
  },
];

export const ISSUE_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "Open", label: "Open" },
  { value: "In Progress", label: "In Progress" },
  { value: "Resolved", label: "Resolved" },
  { value: "Closed", label: "Closed" },
];

export const ISSUE_SEVERITY_FILTER_OPTIONS = [
  { value: "all", label: "All Severities" },
  { value: "Critical", label: "Critical" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

export const ISSUE_SOURCE_FILTER_OPTIONS = [
  { value: "all", label: "All Sources" },
  { value: "Staff", label: "Staff" },
  { value: "Client Files", label: "Client Files" },
  { value: "Documents", label: "Documents" },
  { value: "Incidents", label: "Incidents" },
  { value: "Medication MAR", label: "Medication MAR" },
];

export type CorrectiveActionStatus = "Open" | "In Progress" | "Completed";

export interface CorrectiveAction {
  id: string;
  action: string;
  relatedIssue: string;
  owner: string;
  dueDate: string;
  progressPercent: number;
  status: CorrectiveActionStatus;
}

export const CORRECTIVE_ACTIONS: CorrectiveAction[] = [
  { id: "ca-1", action: "Obtain missing care plan", relatedIssue: "Care plan missing", owner: "Sarah J.", dueDate: "Due May 20", progressPercent: 50, status: "In Progress" },
  { id: "ca-2", action: "Renew CPR certification", relatedIssue: "CPR renewal due", owner: "James W.", dueDate: "Due May 25", progressPercent: 20, status: "In Progress" },
  { id: "ca-3", action: "Investigate medication error", relatedIssue: "Med error follow-up", owner: "Linda B.", dueDate: "Due May 18", progressPercent: 75, status: "In Progress" },
  { id: "ca-4", action: "Complete incident report", relatedIssue: "Investigation pending", owner: "Robert T.", dueDate: "Due May 22", progressPercent: 30, status: "In Progress" },
  { id: "ca-5", action: "Policy acknowledgment", relatedIssue: "Policy ack. missing", owner: "All Staff", dueDate: "Due May 28", progressPercent: 10, status: "Open" },
];

export const CORRECTIVE_ACTIONS_TOTAL = 8;

export interface UpcomingAudit {
  id: string;
  title: string;
  date: string;
}

export const UPCOMING_AUDITS: UpcomingAudit[] = [
  { id: "aud-1", title: "State Health Department Audit", date: "Jun 25, 2024" },
  { id: "aud-2", title: "Fire Safety Inspection", date: "Jul 02, 2024" },
  { id: "aud-3", title: "Medication Management Audit", date: "Jul 15, 2024" },
];

export interface ComplianceReport {
  id: string;
  name: string;
  generatedDate: string;
}

export const COMPLIANCE_REPORTS: ComplianceReport[] = [
  { id: "rep-1", name: "Compliance Summary Report", generatedDate: "Generated May 11, 2024" },
  { id: "rep-2", name: "Audit Readiness Report", generatedDate: "Generated May 10, 2024" },
  { id: "rep-3", name: "Medication Compliance Report", generatedDate: "Generated May 09, 2024" },
];

export interface AuditLogEntry {
  id: string;
  description: string;
  timestamp: string;
  actor: string;
}

export const AUDIT_LOG: AuditLogEntry[] = [
  { id: "log-1", description: "Corrective action completed: Obtain care plan", timestamp: "May 11, 2024 · 2:45 PM", actor: "Sarah Johnson" },
  { id: "log-2", description: "Document uploaded: Policy Signed.pdf", timestamp: "May 11, 2024 · 1:32 PM", actor: "James Wilson" },
  { id: "log-3", description: "Staff CPR certification updated: Lisa Green", timestamp: "May 11, 2024 · 11:05 AM", actor: "Linda Brown" },
];
