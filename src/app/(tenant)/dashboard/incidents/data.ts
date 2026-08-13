export interface IncidentStats {
  totalIncidents: number;
  totalIncidentsTrend: string;
  criticalIncidents: number;
  pendingSupervisorReview: number;
  draftReports: number;
}

export const INCIDENT_STATS: IncidentStats = {
  totalIncidents: 124,
  totalIncidentsTrend: "+8 this month",
  criticalIncidents: 6,
  pendingSupervisorReview: 18,
  draftReports: 7,
};

export type IncidentTabId = "all" | "mine";

export interface IncidentTab {
  id: IncidentTabId;
  label: string;
}

export const INCIDENT_TABS: IncidentTab[] = [
  { id: "all", label: "All Reports" },
  { id: "mine", label: "My Tasks" },
];

export type IncidentSeverity = "Critical" | "High" | "Medium" | "Low";
export type SupervisorReviewStatus = "Reviewing" | "Approved" | "Pending";
export type CaseStatus = "Draft" | "Submitted" | "Under Investigation";

export interface IncidentEntry {
  id: string;
  incidentId: string;
  type: string;
  /** Longer human-readable title, e.g. "Client refused morning medication" — falls back to `type` when absent. */
  title?: string;
  client: string;
  residence: string;
  severity: IncidentSeverity;
  date: string;
  time: string;
  supervisorStatus: SupervisorReviewStatus;
  caseStatus: CaseStatus;
  description: string;
  /** Full Add/Edit Incident form snapshot (typed as IncidentFormValues in incidentFormSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export const INCIDENT_ENTRIES: IncidentEntry[] = [
  {
    id: "inc-1",
    incidentId: "#INC-8291",
    type: "Medication Refusal",
    client: "Arthur Morgan",
    residence: "Green Valley Apts.",
    severity: "High",
    date: "Oct 24, 2023",
    time: "08:45 AM",
    supervisorStatus: "Reviewing",
    caseStatus: "Under Investigation",
    description: "Client refused evening medication and became verbally agitated when staff attempted to reason with him.",
  },
  {
    id: "inc-2",
    incidentId: "#INC-8288",
    type: "Self-harm Risk",
    client: "Sarah Connor",
    residence: "Maple Ridge Center",
    severity: "Critical",
    date: "Oct 23, 2023",
    time: "11:15 PM",
    supervisorStatus: "Approved",
    caseStatus: "Submitted",
    description: "Overnight staff observed client expressing distress and self-harm ideation; crisis protocol was initiated immediately.",
  },
  {
    id: "inc-3",
    incidentId: "#INC-8279",
    type: "Property Damage",
    client: "John Marston",
    residence: "Westside Villa",
    severity: "Low",
    date: "Oct 22, 2023",
    time: "02:30 PM",
    supervisorStatus: "Pending",
    caseStatus: "Draft",
    description: "Client accidentally damaged a common-area lamp while moving furniture; no injuries reported.",
  },
];

export const INCIDENT_SEVERITY_FILTER_OPTIONS = [
  { value: "all", label: "All Severities" },
  { value: "Critical", label: "Critical" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

export const INCIDENT_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "Draft", label: "Draft" },
  { value: "Submitted", label: "Submitted" },
  { value: "Under Investigation", label: "Under Investigation" },
];

export const INCIDENT_RESIDENCE_FILTER_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Green Valley Apts.", label: "Green Valley Apts." },
  { value: "Maple Ridge Center", label: "Maple Ridge Center" },
  { value: "Westside Villa", label: "Westside Villa" },
];

export interface CriticalWatchlistItem {
  id: string;
  name: string;
  residence: string;
  status: CaseStatus;
}

export const CRITICAL_WATCHLIST: CriticalWatchlistItem[] = [
  { id: "cw-1", name: "Sarah Connor", residence: "Maple Ridge Center", status: "Submitted" },
  { id: "cw-2", name: "Arthur Morgan", residence: "Green Valley Apts.", status: "Under Investigation" },
];

export interface InvestigationQueueItem {
  id: string;
  caseName: string;
  stage: string;
}

export const INVESTIGATION_QUEUE: InvestigationQueueItem[] = [
  { id: "iq-1", caseName: "Arthur Morgan case", stage: "Supervisor reviewing" },
  { id: "iq-2", caseName: "John Marston case", stage: "Pending approval" },
];

export const INVESTIGATION_QUEUE_STATS = {
  pendingReview: 18,
  openInvestigations: 7,
};
