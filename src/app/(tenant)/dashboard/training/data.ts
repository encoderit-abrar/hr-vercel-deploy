export type TrainingStatus = "Active" | "Draft" | "Archived";
export type TrainingType = "Course" | "Document" | "Video";
export type ExpiryPeriod = "No Expiry" | "1 Year" | "2 Years" | "Custom";
export type DurationUnit = "Months" | "Years";
export type AssignToMode = "All Staff" | "Specific Roles" | "Specific Residence" | "Individual Staff";
export type TrainingCardBadge = "Completed" | "Pending" | "Overdue";
export type TrainingProgressStatus =
  | "Completed"
  | "In Progress"
  | "Not Started"
  | "Overdue"
  | "Failed — retake";
export type CertificateStatus = "Valid" | "Expiring" | "Expired";
export type ContentItemType = "Video" | "PDF" | "Document";
export type ContentItemStatus = "Completed" | "Pending";
export type QuizQuestionType = "Multiple Choice" | "True / False";
export type TrainingHistoryAction =
  | "Published"
  | "Updated"
  | "Completed"
  | "Reminder"
  | "Overdue"
  | "Assigned";

export interface TrainingStats {
  assigned: number;
  completed: number;
  inProgress: number;
  overdue: number;
  certificatesIssued: number;
}

export interface TrainingContentItem {
  id: string;
  moduleNumber: number;
  type: ContentItemType;
  title: string;
  meta: string;
  status: ContentItemStatus;
}

export interface TrainingQuizQuestion {
  id: string;
  number: number;
  question: string;
  type: QuizQuestionType;
  options: string[];
  correctAnswer: string;
}

export interface TrainingQuizSummary {
  totalQuestions: number;
  passingScore: number;
  attemptsAllowed: number;
  averageScore: number;
}

export interface TrainingStaffProgress {
  id: string;
  staffName: string;
  initials: string;
  role: string;
  residence: string;
  status: TrainingProgressStatus;
  quizScore?: number;
  certificateIssued?: boolean;
  dueDate?: string;
  completedDate?: string;
}

export interface TrainingCertificateRecord {
  id: string;
  staffName: string;
  initials: string;
  issueDate: string;
  expiryDate: string;
  status: CertificateStatus;
}

export interface TrainingHistoryEntry {
  id: string;
  action: TrainingHistoryAction;
  title: string;
  description: string;
  actor?: string;
  timestamp: string;
}

export interface TrainingCourse {
  id: string;
  code: string;
  title: string;
  category: string;
  type: TrainingType;
  description: string;
  status: TrainingStatus;
  mandatory: boolean;
  required: boolean;
  createdBy: string;
  createdOn: string;
  lastUpdated: string;
  expiryPeriod: ExpiryPeriod;
  customDuration?: { value: number; unit: DurationUnit };
  stats: TrainingStats;
  learningObjectives: string[];
  content: TrainingContentItem[];
  quizEnabled: boolean;
  quizSummary: TrainingQuizSummary;
  quizQuestions: TrainingQuizQuestion[];
  assignTo: AssignToMode;
  assignedRoles: string[];
  assignedResidences: string[];
  dueDate?: string;
  startDate?: string;
  reminderSchedule: string[];
  reminderChannels: string[];
  staffProgress: TrainingStaffProgress[];
  certificates: TrainingCertificateRecord[];
  history: TrainingHistoryEntry[];
  cardBadge: TrainingCardBadge;
  cardAction: "View" | "Enroll";
}

export function expiryCadenceLabel(course: Pick<TrainingCourse, "expiryPeriod" | "customDuration">): string {
  if (course.expiryPeriod === "No Expiry") return "Never expires";
  if (course.expiryPeriod === "Custom" && course.customDuration) {
    return `Every ${course.customDuration.value} ${course.customDuration.unit.toLowerCase()}`;
  }
  return `Every ${course.expiryPeriod === "1 Year" ? "12" : "24"} months`;
}

const MEDICATION_SAFETY_STAFF_PROGRESS: TrainingStaffProgress[] = [
  {
    id: "tsp-1",
    staffName: "Sarah Williams",
    initials: "SW",
    role: "Registered Nurse",
    residence: "Sunrise House",
    status: "Completed",
    quizScore: 92,
    certificateIssued: true,
    completedDate: "Jul 10, 2026",
  },
  {
    id: "tsp-2",
    staffName: "Rina Patel",
    initials: "RP",
    role: "Support Worker",
    residence: "Maple Court",
    status: "In Progress",
    dueDate: "Aug 15, 2026",
  },
  {
    id: "tsp-3",
    staffName: "Marcus Lee",
    initials: "ML",
    role: "Support Worker",
    residence: "Maple Court",
    status: "In Progress",
    dueDate: "Jul 30, 2026",
  },
  {
    id: "tsp-4",
    staffName: "Grace Ahn",
    initials: "GA",
    role: "Compliance Lead",
    residence: "Cedar Grove",
    status: "Completed",
    quizScore: 88,
    certificateIssued: true,
    completedDate: "Jul 8, 2026",
  },
  {
    id: "tsp-5",
    staffName: "James Torres",
    initials: "JT",
    role: "Support Worker",
    residence: "Maple Court",
    status: "Failed — retake",
    quizScore: 64,
    certificateIssued: false,
    completedDate: "Jul 3, 2026",
  },
  {
    id: "tsp-6",
    staffName: "Kayla Ng",
    initials: "KN",
    role: "Support Worker",
    residence: "Sunrise House",
    status: "Not Started",
    dueDate: "Aug 15, 2026",
  },
  {
    id: "tsp-7",
    staffName: "David Osei",
    initials: "DO",
    role: "Registered Nurse",
    residence: "Cedar Grove",
    status: "Completed",
    quizScore: 95,
    certificateIssued: true,
    completedDate: "Jul 11, 2026",
  },
  {
    id: "tsp-8",
    staffName: "Emma Hayes",
    initials: "EH",
    role: "Support Worker",
    residence: "Sunrise House",
    status: "In Progress",
  },
];

const MEDICATION_SAFETY_CERTIFICATES: TrainingCertificateRecord[] = [
  { id: "cert-1", staffName: "Sarah Williams", initials: "SW", issueDate: "Jul 10, 2026", expiryDate: "Jul 10, 2027", status: "Valid" },
  { id: "cert-2", staffName: "Grace Ahn", initials: "GA", issueDate: "Jul 8, 2026", expiryDate: "Jul 8, 2027", status: "Valid" },
  { id: "cert-3", staffName: "David Osei", initials: "DO", issueDate: "Jul 11, 2026", expiryDate: "Jul 11, 2027", status: "Valid" },
  { id: "cert-4", staffName: "Aaron Lin", initials: "AL", issueDate: "Jun 2, 2025", expiryDate: "Jun 2, 2026", status: "Expired" },
  { id: "cert-5", staffName: "Mia Cole", initials: "MC", issueDate: "Jul 5, 2026", expiryDate: "Jul 5, 2027", status: "Valid" },
  { id: "cert-6", staffName: "Tom Park", initials: "TP", issueDate: "Jul 1, 2026", expiryDate: "Aug 1, 2026", status: "Expiring" },
];

const MEDICATION_SAFETY_HISTORY: TrainingHistoryEntry[] = [
  {
    id: "hist-1",
    action: "Published",
    title: "Training published",
    description: "Course made live and assigned to 86 staff across 3 residences.",
    timestamp: "Jun 12, 2026 · 09:14 AM",
  },
  {
    id: "hist-2",
    action: "Updated",
    title: "Content updated",
    description: "Module 4 \"Error Reporting & Escalation\" video replaced.",
    timestamp: "Jul 9, 2026 · 02:41 PM",
  },
  {
    id: "hist-3",
    action: "Completed",
    title: "Completed by Sarah Williams",
    description: "Passed assessment with 92% — certificate issued.",
    actor: "Sarah Williams",
    timestamp: "Jul 10, 2026 · 11:05 AM",
  },
  {
    id: "hist-4",
    action: "Reminder",
    title: "Reminder sent",
    description: "Automated reminder sent to 19 in-progress staff.",
    timestamp: "Jul 12, 2026 · 08:00 AM",
  },
  {
    id: "hist-5",
    action: "Overdue",
    title: "Marked overdue",
    description: "Marcus Lee missed the Jul 30 due date.",
    timestamp: "Jul 31, 2026 · 12:00 AM",
  },
  {
    id: "hist-6",
    action: "Assigned",
    title: "Assignment added",
    description: "Grace Ahn added to training roster.",
    actor: "Priya Nair",
    timestamp: "Aug 1, 2026 · 10:22 AM",
  },
];

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    id: "trn-014",
    code: "TRN-2026-014",
    title: "Medication Safety Training",
    category: "Medication MAR",
    type: "Course",
    description:
      "This mandatory training equips care staff with the knowledge and competency required to safely administer, record and monitor medications in line with CQC standards and organisation policy. It covers the six rights of medication administration, MAR chart documentation, controlled drug handling, and error reporting.",
    status: "Active",
    mandatory: true,
    required: true,
    createdBy: "Dr. Alan Reyes",
    createdOn: "Jun 12, 2026",
    lastUpdated: "Jul 9, 2026",
    expiryPeriod: "1 Year",
    stats: { assigned: 86, completed: 54, inProgress: 19, overdue: 13, certificatesIssued: 54 },
    learningObjectives: [
      "Apply the six rights of medication administration",
      "Complete MAR charts accurately and legibly",
      "Follow safe controlled-drug handling procedures",
      "Report and escalate medication errors correctly",
    ],
    content: [
      { id: "cnt-1", moduleNumber: 1, type: "Video", title: "Introduction to Medication Safety", meta: "Module 1 · Video · 12:40", status: "Completed" },
      { id: "cnt-2", moduleNumber: 2, type: "Video", title: "The Six Rights of Medication Administration", meta: "Module 2 · Video · 09:15", status: "Completed" },
      { id: "cnt-3", moduleNumber: 3, type: "PDF", title: "MAR Chart Documentation", meta: "Module 3 · PDF guide", status: "Completed" },
      { id: "cnt-4", moduleNumber: 3, type: "Document", title: "Controlled Drugs Handling Policy", meta: "Reference document", status: "Pending" },
      { id: "cnt-5", moduleNumber: 4, type: "Video", title: "Error Reporting & Escalation", meta: "Module 4 · Video · 07:30", status: "Pending" },
    ],
    quizSummary: { totalQuestions: 20, passingScore: 80, attemptsAllowed: 3, averageScore: 87 },
    quizQuestions: [
      {
        id: "q-1",
        number: 1,
        question: "How many rights of medication administration are there?",
        type: "Multiple Choice",
        options: ["Four", "Five", "Six", "Seven"],
        correctAnswer: "Six",
      },
      {
        id: "q-2",
        number: 2,
        question: "Controlled drugs require a second qualified staff member to witness and sign for administration.",
        type: "True / False",
        options: ["True", "False"],
        correctAnswer: "True",
      },
      {
        id: "q-3",
        number: 3,
        question: "What is the first action you must take if a medication error occurs?",
        type: "Multiple Choice",
        options: [
          "Ignore it if the dose was minor",
          "Report it immediately to the nurse in charge",
          "Wait until the next shift handover",
          "Document it at the end of the week",
        ],
        correctAnswer: "Report it immediately to the nurse in charge",
      },
    ],
    quizEnabled: true,
    assignTo: "Specific Roles",
    assignedRoles: ["Registered Nurse","Medication Aide","Support Worker"],
    assignedResidences: [],
    dueDate: "Aug 15, 2026",
    startDate: "Jul 18, 2026",
    reminderSchedule: ["7d","3d"],
    reminderChannels: ["push","email"],
    staffProgress: MEDICATION_SAFETY_STAFF_PROGRESS,
    certificates: MEDICATION_SAFETY_CERTIFICATES,
    history: MEDICATION_SAFETY_HISTORY,
    cardBadge: "Completed",
    cardAction: "View",
  },
  {
    id: "trn-015",
    code: "TRN-2026-015",
    title: "Safeguarding Adults — Level 2",
    category: "Safeguarding",
    type: "Course",
    description: "Recognising, recording and reporting signs of abuse.",
    status: "Active",
    mandatory: true,
    required: true,
    createdBy: "Dr. Alan Reyes",
    createdOn: "May 2, 2026",
    lastUpdated: "May 2, 2026",
    expiryPeriod: "2 Years",
    stats: { assigned: 72, completed: 40, inProgress: 22, overdue: 10, certificatesIssued: 40 },
    learningObjectives: [],
    content: [],
    quizSummary: { totalQuestions: 15, passingScore: 75, attemptsAllowed: 3, averageScore: 81 },
    quizQuestions: [],
    quizEnabled: true,
    assignTo: "All Staff",
    assignedRoles: [],
    assignedResidences: [],
    dueDate: "Jun 1, 2026",
    startDate: "May 2, 2026",
    reminderSchedule: ["7d"],
    reminderChannels: ["email"],
    staffProgress: [],
    certificates: [],
    history: [],
    cardBadge: "Pending",
    cardAction: "Enroll",
  },
  {
    id: "trn-016",
    code: "TRN-2026-016",
    title: "Fire Safety & Evacuation",
    category: "Health & Safety",
    type: "Course",
    description: "Emergency procedures, extinguisher use and drills.",
    status: "Active",
    mandatory: true,
    required: true,
    createdBy: "Dr. Alan Reyes",
    createdOn: "Apr 18, 2026",
    lastUpdated: "Apr 18, 2026",
    expiryPeriod: "1 Year",
    stats: { assigned: 90, completed: 65, inProgress: 12, overdue: 13, certificatesIssued: 65 },
    learningObjectives: [],
    content: [],
    quizSummary: { totalQuestions: 10, passingScore: 80, attemptsAllowed: 3, averageScore: 84 },
    quizQuestions: [],
    quizEnabled: true,
    assignTo: "All Staff",
    assignedRoles: [],
    assignedResidences: [],
    dueDate: "May 20, 2026",
    startDate: "Apr 18, 2026",
    reminderSchedule: ["7d","3d","due"],
    reminderChannels: ["push","email"],
    staffProgress: [],
    certificates: [],
    history: [],
    cardBadge: "Overdue",
    cardAction: "View",
  },
  {
    id: "trn-017",
    code: "TRN-2026-017",
    title: "Infection Prevention & Control",
    category: "Health & Safety",
    type: "Course",
    description: "Hand hygiene, PPE standards and outbreak response.",
    status: "Active",
    mandatory: true,
    required: true,
    createdBy: "Dr. Alan Reyes",
    createdOn: "Mar 3, 2026",
    lastUpdated: "Mar 3, 2026",
    expiryPeriod: "1 Year",
    stats: { assigned: 80, completed: 58, inProgress: 14, overdue: 8, certificatesIssued: 58 },
    learningObjectives: [],
    content: [],
    quizSummary: { totalQuestions: 12, passingScore: 80, attemptsAllowed: 3, averageScore: 89 },
    quizQuestions: [],
    quizEnabled: true,
    assignTo: "All Staff",
    assignedRoles: [],
    assignedResidences: [],
    dueDate: "Apr 3, 2026",
    startDate: "Mar 3, 2026",
    reminderSchedule: ["3d"],
    reminderChannels: ["push"],
    staffProgress: [],
    certificates: [],
    history: [],
    cardBadge: "Completed",
    cardAction: "View",
  },
  {
    id: "trn-018",
    code: "TRN-2026-018",
    title: "Moving & Handling",
    category: "Health & Safety",
    type: "Video",
    description: "Safe transfer and repositioning techniques.",
    status: "Active",
    mandatory: false,
    required: false,
    createdBy: "Dr. Alan Reyes",
    createdOn: "Feb 20, 2026",
    lastUpdated: "Feb 20, 2026",
    expiryPeriod: "1 Year",
    stats: { assigned: 60, completed: 30, inProgress: 20, overdue: 10, certificatesIssued: 30 },
    learningObjectives: [],
    content: [],
    quizSummary: { totalQuestions: 10, passingScore: 75, attemptsAllowed: 3, averageScore: 78 },
    quizQuestions: [],
    quizEnabled: false,
    assignTo: "Specific Roles",
    assignedRoles: ["Support Worker","Medication Aide"],
    assignedResidences: [],
    dueDate: "Mar 20, 2026",
    startDate: "Feb 20, 2026",
    reminderSchedule: [],
    reminderChannels: ["email"],
    staffProgress: [],
    certificates: [],
    history: [],
    cardBadge: "Pending",
    cardAction: "Enroll",
  },
  {
    id: "trn-019",
    code: "TRN-2026-019",
    title: "Basic Life Support (CPR)",
    category: "Clinical",
    type: "Course",
    description: "Adult resuscitation and choking response certification.",
    status: "Active",
    mandatory: true,
    required: true,
    createdBy: "Dr. Alan Reyes",
    createdOn: "Jan 15, 2026",
    lastUpdated: "Jan 15, 2026",
    expiryPeriod: "1 Year",
    stats: { assigned: 86, completed: 70, inProgress: 10, overdue: 6, certificatesIssued: 70 },
    learningObjectives: [],
    content: [],
    quizSummary: { totalQuestions: 10, passingScore: 80, attemptsAllowed: 3, averageScore: 90 },
    quizQuestions: [],
    quizEnabled: true,
    assignTo: "All Staff",
    assignedRoles: [],
    assignedResidences: [],
    dueDate: "Feb 15, 2026",
    startDate: "Jan 15, 2026",
    reminderSchedule: ["7d","due"],
    reminderChannels: ["push","email"],
    staffProgress: [],
    certificates: [],
    history: [],
    cardBadge: "Completed",
    cardAction: "View",
  },
];

export function getTrainingCourseById(id: string): TrainingCourse | undefined {
  return TRAINING_COURSES.find((course) => course.id === id);
}
