export const COMPLIANCE_RESIDENCE_OPTIONS = [
  { value: "Meadow View", label: "Meadow View" },
  { value: "Riverbend House", label: "Riverbend House" },
  { value: "Sunrise House", label: "Sunrise House" },
];

export const FINDING_CATEGORY_OPTIONS = [
  { value: "Staff Expiry", label: "Staff Expiry" },
  { value: "Client File", label: "Client File" },
  { value: "Incident", label: "Incident" },
  { value: "MAR", label: "MAR" },
  { value: "Document", label: "Document" },
  { value: "Task", label: "Task" },
  { value: "Policy", label: "Policy" },
  { value: "Other", label: "Other" },
];

export const SOURCE_RECORD_TYPE_OPTIONS = [
  { value: "Incident", label: "Incident" },
  { value: "MAR", label: "MAR" },
  { value: "Document", label: "Document" },
  { value: "Task", label: "Task" },
  { value: "Training", label: "Training" },
  { value: "Appointment", label: "Appointment" },
  { value: "Other", label: "Other" },
];

export const ISSUE_ORIGIN_OPTIONS = [
  { value: "Internal Audit", label: "Internal Audit" },
  { value: "Automated Alert", label: "Automated Alert" },
  { value: "Staff Report", label: "Staff Report" },
  { value: "Regulatory Inspection", label: "Regulatory Inspection" },
];

export const RISK_CONTEXT_OPTIONS = [
  { value: "Medication Management & Client Safety", label: "Medication Management & Client Safety · CQC Regulation 12" },
  { value: "Staffing & Fit and Proper Persons", label: "Staffing & Fit and Proper Persons · CQC Regulation 19" },
  { value: "Safeguarding & Client Protection", label: "Safeguarding & Client Protection · CQC Regulation 13" },
  { value: "Records & Governance", label: "Records & Governance · CQC Regulation 17" },
];

export interface SeverityOption {
  value: "Low" | "Medium" | "High" | "Critical";
  label: string;
  description: string;
}

export const SEVERITY_OPTIONS: SeverityOption[] = [
  { value: "Low", label: "Low", description: "Minor, no client impact" },
  { value: "Medium", label: "Medium", description: "Process gap, monitor" },
  { value: "High", label: "High", description: "Client risk, act now" },
  { value: "Critical", label: "Critical", description: "Immediate escalation" },
];

export const PRIORITY_OPTIONS = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
  { value: "Critical", label: "Critical" },
];

export const REVIEW_STATUS_OPTIONS = [
  { value: "Open", label: "Open" },
  { value: "In Progress", label: "In Progress" },
  { value: "Resolved", label: "Resolved" },
  { value: "Closed", label: "Closed" },
];

export const LINKABLE_RECORD_TYPES = ["Incident", "MAR", "Client Record", "Staff Record", "Document", "Training"] as const;

export interface CompliancePersonOption {
  id: string;
  name: string;
  subtitle: string;
}

/** Local to this module, mirroring how other modules keep their own picker option lists rather than cross-importing another module's mock data. */
export const COMPLIANCE_CLIENT_OPTIONS: CompliancePersonOption[] = [
  { id: "cli-1", name: "Arthur Morgan", subtitle: "Client · Green Valley Apts." },
  { id: "cli-2", name: "Sarah Connor", subtitle: "Client · Maple Ridge Center" },
  { id: "cli-3", name: "John Marston", subtitle: "Client · Westside Villa" },
  { id: "cli-4", name: "Dorothy Mercer", subtitle: "Client · #CLT-1187" },
];

export const COMPLIANCE_STAFF_OPTIONS: CompliancePersonOption[] = [
  { id: "stf-1", name: "Sarah Williams", subtitle: "Residence Manager" },
  { id: "stf-2", name: "R. Patel", subtitle: "Registered Nurse" },
  { id: "stf-3", name: "M. Lee", subtitle: "Support Worker" },
  { id: "stf-4", name: "James Wilson", subtitle: "Support Worker" },
];

export const COMPLIANCE_REVIEWER_OPTIONS: CompliancePersonOption[] = [
  { id: "rev-1", name: "Grace Ahn", subtitle: "Compliance Lead" },
  { id: "rev-2", name: "Marcus Reid", subtitle: "Quality Assurance Manager" },
  { id: "rev-3", name: "Linda Brown", subtitle: "Compliance Officer" },
];

export interface LinkableRecordOption {
  id: string;
  type: (typeof LINKABLE_RECORD_TYPES)[number];
  label: string;
  residence: string;
}

export const LINKABLE_RECORDS: LinkableRecordOption[] = [
  { id: "rec-1", type: "Incident", label: "INC-2026-0219 · Medication administration delay", residence: "Sunrise House" },
  { id: "rec-2", type: "MAR", label: "MAR-2026-0771 · Metformin 500mg evening round", residence: "Sunrise House" },
  { id: "rec-3", type: "Staff Record", label: "STF-0442 · R. Patel — Medication cert expired", residence: "Sunrise House" },
  { id: "rec-4", type: "Staff Record", label: "STF-0518 · M. Lee — Medication cert expired", residence: "Sunrise House" },
  { id: "rec-5", type: "Document", label: "DOC-1120 · Medication Competency Policy v4", residence: "Sunrise House" },
  { id: "rec-6", type: "Training", label: "TRN-3391 · Medication Competency Assessment", residence: "Sunrise House" },
  { id: "rec-7", type: "Incident", label: "INC-2026-0244 · Fall in common area", residence: "Maple Ridge Center" },
  { id: "rec-8", type: "Client Record", label: "CLT-1187 · Dorothy Mercer care plan", residence: "Sunrise House" },
];

export const SUGGESTED_IMPROVEMENT_TEXT =
  "Consider adding a quarterly medication competency re-audit to the residence's compliance calendar to catch expiring certifications before they lapse.";
