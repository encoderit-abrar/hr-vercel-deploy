export interface DocumentStats {
  totalDocuments: number;
  totalDocumentsTrend: string;
  missingRequired: number;
  expiringSoon: number;
  restrictedFiles: number;
}

export const DOCUMENT_STATS: DocumentStats = {
  totalDocuments: 1284,
  totalDocumentsTrend: "+12% from last 30 days",
  missingRequired: 17,
  expiringSoon: 9,
  restrictedFiles: 86,
};

export type DocumentFileType = "pdf" | "xlsx" | "docx";
export type DocumentOwnerType = "Client" | "Staff" | "User" | "Other";
export type DocumentVisibility = "Team Only" | "Family Visible" | "Public" | "Restricted";
export type DocumentExpiryTone = "normal" | "warning";

export interface DocumentEntry {
  id: string;
  name: string;
  fileType: DocumentFileType;
  ownerType: DocumentOwnerType;
  ownerName: string;
  category: string;
  expiryDate: string | null;
  expiryTone: DocumentExpiryTone;
  visibility: DocumentVisibility;
  uploadedBy: string;
  uploadedDate: string;
  restricted: boolean;
  /** Full upload-form snapshot for this document (typed as DocumentFormValues in documentFormSchema.ts) — kept as unknown here to avoid a circular import. */
  details?: unknown;
}

export const DOCUMENT_ENTRIES: DocumentEntry[] = [
  {
    id: "doc-1",
    name: "Care Plan.pdf",
    fileType: "pdf",
    ownerType: "Client",
    ownerName: "John Doe",
    category: "Care Plan",
    expiryDate: "Apr 22, 2025",
    expiryTone: "normal",
    visibility: "Team Only",
    uploadedBy: "John Doe",
    uploadedDate: "Apr 22, 2024",
    restricted: false,
  },
  {
    id: "doc-2",
    name: "CPR Certificate.pdf",
    fileType: "pdf",
    ownerType: "Staff",
    ownerName: "Sarah Johnson",
    category: "Certification",
    expiryDate: "Aug 15, 2024",
    expiryTone: "warning",
    visibility: "Team Only",
    uploadedBy: "Sarah Johnson",
    uploadedDate: "Feb 15, 2024",
    restricted: false,
  },
  {
    id: "doc-3",
    name: "Policy Signed.pdf",
    fileType: "pdf",
    ownerType: "Staff",
    ownerName: "James Wilson",
    category: "Policy",
    expiryDate: null,
    expiryTone: "normal",
    visibility: "Team Only",
    uploadedBy: "James Wilson",
    uploadedDate: "Mar 02, 2024",
    restricted: false,
  },
  {
    id: "doc-4",
    name: "Assessment.pdf",
    fileType: "pdf",
    ownerType: "Client",
    ownerName: "Mary Brown",
    category: "Assessment",
    expiryDate: "May 10, 2025",
    expiryTone: "normal",
    visibility: "Family Visible",
    uploadedBy: "Mary Brown",
    uploadedDate: "May 10, 2024",
    restricted: false,
  },
  {
    id: "doc-5",
    name: "Immunization Record.xlsx",
    fileType: "xlsx",
    ownerType: "Client",
    ownerName: "Robert Davis",
    category: "Medical Record",
    expiryDate: "Jul 01, 2024",
    expiryTone: "warning",
    visibility: "Team Only",
    uploadedBy: "Robert Davis",
    uploadedDate: "Mar 28, 2024",
    restricted: false,
  },
  {
    id: "doc-6",
    name: "Driver License.pdf",
    fileType: "pdf",
    ownerType: "Staff",
    ownerName: "Robert Miller",
    category: "ID",
    expiryDate: "Jan 15, 2025",
    expiryTone: "normal",
    visibility: "Restricted",
    uploadedBy: "Robert Miller",
    uploadedDate: "Jan 15, 2024",
    restricted: true,
  },
  {
    id: "doc-7",
    name: "House Rules Acknowledgment.docx",
    fileType: "docx",
    ownerType: "Other",
    ownerName: "Sunrise Home",
    category: "Policy",
    expiryDate: null,
    expiryTone: "normal",
    visibility: "Public",
    uploadedBy: "Tenant Admin",
    uploadedDate: "Jan 05, 2024",
    restricted: false,
  },
  {
    id: "doc-8",
    name: "TB Test Result.pdf",
    fileType: "pdf",
    ownerType: "Client",
    ownerName: "Linda Green",
    category: "Medical Record",
    expiryDate: "Jun 30, 2024",
    expiryTone: "warning",
    visibility: "Team Only",
    uploadedBy: "Linda Green",
    uploadedDate: "Dec 30, 2023",
    restricted: false,
  },
];

export const DOCUMENT_TYPE_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "pdf", label: "PDF" },
  { value: "xlsx", label: "Excel" },
  { value: "docx", label: "Word" },
];

export const DOCUMENT_CATEGORY_FILTER_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "Care Plan", label: "Care Plan" },
  { value: "Medical Record", label: "Medical Record" },
  { value: "Policy", label: "Policy" },
  { value: "Certification", label: "Certification" },
  { value: "ID", label: "ID" },
  { value: "Assessment", label: "Assessment" },
];

export const DOCUMENT_OWNER_FILTER_OPTIONS = [
  { value: "all", label: "All Owners" },
  { value: "Client", label: "Clients" },
  { value: "Staff", label: "Staff" },
  { value: "User", label: "Users" },
  { value: "Other", label: "Other" },
];

export const DOCUMENT_TIME_FILTER_OPTIONS = [
  { value: "all", label: "All Time" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
  { value: "365", label: "Last year" },
];

export interface DocumentCategoryBreakdown {
  label: string;
  count: number;
  percent: string;
  color: string;
}

export const DOCUMENT_CATEGORY_BREAKDOWN: DocumentCategoryBreakdown[] = [
  { label: "Care Plan", count: 298, percent: "23%", color: "#2A5DA6" },
  { label: "Medical Record", count: 256, percent: "20%", color: "#0E7C7B" },
  { label: "Policy", count: 198, percent: "15%", color: "#E8A33D" },
  { label: "Certification", count: 176, percent: "14%", color: "#7656D6" },
  { label: "ID", count: 142, percent: "11%", color: "#D64545" },
  { label: "Assessment", count: 98, percent: "8%", color: "#B4805A" },
  { label: "Other", count: 114, percent: "9%", color: "#5C6B80" },
];

export type ComplianceAlertTone = "critical" | "warning" | "secondary" | "purple";

export interface ComplianceAlert {
  id: string;
  count: number;
  title: string;
  description: string;
  actionLabel: string;
  tone: ComplianceAlertTone;
}

export const DOCUMENT_OWNER_TYPE_OPTIONS = [
  { value: "Client", label: "Client" },
  { value: "Staff", label: "Staff" },
  { value: "User", label: "User" },
  { value: "Other", label: "Other" },
];

export const DOCUMENT_VISIBILITY_OPTIONS = [
  { value: "Team Only", label: "Team Only" },
  { value: "Family Visible", label: "Family Visible" },
  { value: "Public", label: "Public" },
  { value: "Restricted", label: "Restricted" },
];

export const DOCUMENT_CATEGORY_OPTIONS = [
  { value: "Care Plan", label: "Care Plan" },
  { value: "Medical Record", label: "Medical Record" },
  { value: "Policy", label: "Policy" },
  { value: "Certification", label: "Certification" },
  { value: "ID", label: "ID" },
  { value: "Assessment", label: "Assessment" },
  { value: "Other", label: "Other" },
];

export const DOCUMENT_ACCEPTED_FILE_CHIPS = ["PDF", "DOCX", "XLSX", "JPG", "PNG", "HEIC"];

export interface DocumentOwnerOption {
  id: string;
  name: string;
}

/** Local to this module, mirroring how other modules keep their own owner-picker option lists rather than cross-importing another module's mock data. Swap for real client/staff/user directories later. */
export const DOCUMENT_CLIENT_OPTIONS: DocumentOwnerOption[] = [
  { id: "cli-1", name: "John Doe" },
  { id: "cli-2", name: "Mary Brown" },
  { id: "cli-3", name: "Robert Davis" },
  { id: "cli-4", name: "Linda Green" },
  { id: "cli-5", name: "Dorothy Mercer" },
];

export const DOCUMENT_STAFF_OPTIONS: DocumentOwnerOption[] = [
  { id: "stf-1", name: "Sarah Johnson" },
  { id: "stf-2", name: "James Wilson" },
  { id: "stf-3", name: "Robert Miller" },
  { id: "stf-4", name: "Sarah Williams" },
];

export const DOCUMENT_USER_OPTIONS: DocumentOwnerOption[] = [
  { id: "usr-1", name: "Priya Sharma" },
  { id: "usr-2", name: "Daniel Martinez" },
  { id: "usr-3", name: "Lisa Thompson" },
];

export const UPLOAD_TIPS = [
  "Max file size is 10MB per document.",
  "Accepted formats: PDF, DOCX, XLSX, JPG, PNG, HEIC.",
  "Restricted files are only visible to admins and the assigned owner.",
  "Family Visible documents appear in the family portal immediately.",
  "Set an expiry date to get automatic renewal reminders.",
];

export const COMPLIANCE_ALERTS: ComplianceAlert[] = [
  {
    id: "alert-missing",
    count: 17,
    title: "Missing Required Documents",
    description: "Required documents are missing for clients or staff.",
    actionLabel: "Review",
    tone: "critical",
  },
  {
    id: "alert-expiring",
    count: 9,
    title: "Documents Expiring Soon",
    description: "Documents will expire within the next 30 days.",
    actionLabel: "Review",
    tone: "warning",
  },
  {
    id: "alert-restricted",
    count: 86,
    title: "Restricted Files",
    description: "Files with restricted access settings.",
    actionLabel: "Manage",
    tone: "secondary",
  },
  {
    id: "alert-policy",
    count: 3,
    title: "Policy Acknowledgments Due",
    description: "Policies awaiting acknowledgment.",
    actionLabel: "Review",
    tone: "purple",
  },
];
