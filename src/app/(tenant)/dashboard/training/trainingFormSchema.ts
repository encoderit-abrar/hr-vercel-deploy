import { z } from "zod";

import {
  TRAINING_COURSES,
  type AssignToMode,
  type ContentItemType,
  type DurationUnit,
  type QuizQuestionType,
  type TrainingCertificateRecord,
  type TrainingContentItem,
  type TrainingCourse,
  type TrainingHistoryEntry,
  type TrainingStaffProgress,
} from "./data";
import { TRAINING_STAFF_DIRECTORY } from "./trainingFormOptions";

export interface QuizQuestionDraft {
  id: string;
  question: string;
  type: QuizQuestionType;
  options: string[];
  correctAnswer: string;
}

const questionSchema = z.object({
  id: z.string(),
  question: z.string(),
  type: z.enum(["Multiple Choice", "True / False"]),
  options: z.array(z.string()),
  correctAnswer: z.string(),
});

export const trainingFormSchema = z.object({
  // Step 1 — Training Information
  title: z.string().min(1, "Training title is required"),
  category: z.string().min(1, "Category is required"),
  type: z.enum(["Course", "Document", "Video"]),
  description: z.string().max(500).optional(),
  expiryPeriod: z.enum(["No Expiry", "1 Year", "2 Years", "Custom"]),
  customDurationValue: z.number().optional(),
  customDurationUnit: z.enum(["Months", "Years"]).optional(),

  // Step 2 — Content Upload
  videoFiles: z.custom<File[]>().optional(),
  documentFiles: z.custom<File[]>().optional(),
  orientationFiles: z.custom<File[]>().optional(),
  attachmentFiles: z.custom<File[]>().optional(),

  // Step 3 — Quiz Setup
  quizEnabled: z.boolean(),
  questions: z.array(questionSchema),
  passingScore: z.number().min(0).max(100),
  attemptsAllowed: z.number().min(1),

  // Step 4 — Assignment Rules
  assignTo: z.enum(["All Staff", "Specific Roles", "Specific Residence", "Individual Staff"]),
  roles: z.array(z.string()),
  residences: z.array(z.string()),
  staffIds: z.array(z.string()),
  mandatory: z.boolean(),
  dueDate: z.string().min(1, "Due date is required"),
  startDate: z.string().optional(),
  reminderSchedule: z.array(z.string()),
  reminderChannels: z.array(z.string()),
});

export type TrainingFormValues = z.infer<typeof trainingFormSchema>;

export function createEmptyTrainingFormValues(): TrainingFormValues {
  return {
    title: "",
    category: "",
    type: "Course",
    description: "",
    expiryPeriod: "1 Year",
    customDurationValue: undefined,
    customDurationUnit: "Months",
    videoFiles: [],
    documentFiles: [],
    orientationFiles: [],
    attachmentFiles: [],
    quizEnabled: true,
    questions: [],
    passingScore: 80,
    attemptsAllowed: 3,
    assignTo: "All Staff",
    roles: [],
    residences: [],
    staffIds: [],
    mandatory: true,
    dueDate: "",
    startDate: "",
    reminderSchedule: ["7d"],
    reminderChannels: ["email"],
  };
}

export function trainingToFormValues(course: TrainingCourse): TrainingFormValues {
  return {
    title: course.title,
    category: course.category,
    type: course.type,
    description: course.description,
    expiryPeriod: course.expiryPeriod,
    customDurationValue: course.customDuration?.value,
    customDurationUnit: course.customDuration?.unit ?? "Months",
    videoFiles: [],
    documentFiles: [],
    orientationFiles: [],
    attachmentFiles: [],
    quizEnabled: course.quizEnabled,
    questions: course.quizQuestions.map((q) => ({
      id: q.id,
      question: q.question,
      type: q.type,
      options: q.options,
      correctAnswer: q.correctAnswer,
    })),
    passingScore: course.quizSummary.passingScore,
    attemptsAllowed: course.quizSummary.attemptsAllowed,
    assignTo: course.assignTo,
    roles: course.assignedRoles,
    residences: course.assignedResidences,
    staffIds: [],
    mandatory: course.mandatory,
    dueDate: course.dueDate ?? "",
    startDate: course.startDate ?? "",
    reminderSchedule: course.reminderSchedule,
    reminderChannels: course.reminderChannels,
  };
}

export function trainingEstimatedReach(
  values: Pick<TrainingFormValues, "assignTo" | "roles" | "residences" | "staffIds">,
): number {
  if (values.assignTo === "All Staff") return TRAINING_STAFF_DIRECTORY.length;
  if (values.assignTo === "Specific Roles") {
    return TRAINING_STAFF_DIRECTORY.filter((s) => values.roles.includes(s.role)).length;
  }
  if (values.assignTo === "Specific Residence") {
    return TRAINING_STAFF_DIRECTORY.filter((s) => values.residences.includes(s.residence)).length;
  }
  return values.staffIds.length;
}

function nextTrainingCode(): string {
  const nextNumber = TRAINING_COURSES.length + 15;
  return `TRN-2026-0${nextNumber}`;
}

function buildContentFromUploads(values: TrainingFormValues): TrainingContentItem[] {
  const items: TrainingContentItem[] = [];
  let moduleNumber = 1;

  (values.videoFiles ?? []).forEach((file) => {
    items.push({
      id: `cnt-${Date.now()}-${items.length}`,
      moduleNumber,
      type: "Video",
      title: file.name,
      meta: `Module ${moduleNumber} · Video`,
      status: "Pending",
    });
    moduleNumber += 1;
  });

  (values.documentFiles ?? []).forEach((file) => {
    const type: ContentItemType = file.name.toLowerCase().endsWith(".pdf") ? "PDF" : "Document";
    items.push({
      id: `cnt-${Date.now()}-${items.length}`,
      moduleNumber,
      type,
      title: file.name,
      meta: `Module ${moduleNumber} · ${type} guide`,
      status: "Pending",
    });
    moduleNumber += 1;
  });

  [...(values.orientationFiles ?? []), ...(values.attachmentFiles ?? [])].forEach((file) => {
    items.push({
      id: `cnt-${Date.now()}-${items.length}`,
      moduleNumber,
      type: "Document",
      title: file.name,
      meta: "Reference document",
      status: "Pending",
    });
  });

  return items;
}

function buildStaffProgressFromAssignment(values: TrainingFormValues): TrainingStaffProgress[] {
  let recipients = TRAINING_STAFF_DIRECTORY;
  if (values.assignTo === "Specific Roles") {
    recipients = TRAINING_STAFF_DIRECTORY.filter((s) => values.roles.includes(s.role));
  } else if (values.assignTo === "Specific Residence") {
    recipients = TRAINING_STAFF_DIRECTORY.filter((s) => values.residences.includes(s.residence));
  } else if (values.assignTo === "Individual Staff") {
    recipients = TRAINING_STAFF_DIRECTORY.filter((s) => values.staffIds.includes(s.id));
  }

  return recipients.map((staff) => ({
    id: `tsp-${staff.id}`,
    staffName: staff.name,
    initials: staff.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase(),
    role: staff.role,
    residence: staff.residence,
    status: "Not Started",
    dueDate: values.dueDate,
  }));
}

export function formValuesToTrainingCourse(
  values: TrainingFormValues,
  status: "Draft" | "Active",
  existing?: TrainingCourse,
): TrainingCourse {
  const content = existing && existing.content.length > 0 && (values.videoFiles?.length ?? 0) === 0 && (values.documentFiles?.length ?? 0) === 0
    ? existing.content
    : buildContentFromUploads(values);

  const quizQuestions = values.questions.map((q, index) => ({
    id: q.id,
    number: index + 1,
    question: q.question,
    type: q.type,
    options: q.options,
    correctAnswer: q.correctAnswer,
  }));

  const staffProgress: TrainingStaffProgress[] = existing?.staffProgress.length
    ? existing.staffProgress
    : buildStaffProgressFromAssignment(values);

  const certificates: TrainingCertificateRecord[] = existing?.certificates ?? [];
  const history: TrainingHistoryEntry[] = existing?.history ?? [];

  return {
    id: existing?.id ?? `trn-${Date.now()}`,
    code: existing?.code ?? nextTrainingCode(),
    title: values.title,
    category: values.category,
    type: values.type,
    description: values.description ?? "",
    status,
    mandatory: values.mandatory,
    required: values.mandatory,
    createdBy: existing?.createdBy ?? "Dr. Alan Reyes",
    createdOn: existing?.createdOn ?? new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    lastUpdated: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    expiryPeriod: values.expiryPeriod,
    customDuration:
      values.expiryPeriod === "Custom" && values.customDurationValue
        ? { value: values.customDurationValue, unit: (values.customDurationUnit ?? "Months") as DurationUnit }
        : undefined,
    stats: existing?.stats ?? {
      assigned: staffProgress.length,
      completed: 0,
      inProgress: 0,
      overdue: 0,
      certificatesIssued: 0,
    },
    learningObjectives: existing?.learningObjectives ?? [],
    content,
    quizEnabled: values.quizEnabled,
    quizSummary: {
      totalQuestions: quizQuestions.length,
      passingScore: values.passingScore,
      attemptsAllowed: values.attemptsAllowed,
      averageScore: existing?.quizSummary.averageScore ?? 0,
    },
    quizQuestions,
    assignTo: values.assignTo as AssignToMode,
    assignedRoles: values.roles,
    assignedResidences: values.residences,
    dueDate: values.dueDate,
    startDate: values.startDate,
    reminderSchedule: values.reminderSchedule,
    reminderChannels: values.reminderChannels,
    staffProgress,
    certificates,
    history,
    cardBadge: existing?.cardBadge ?? "Pending",
    cardAction: existing?.cardAction ?? "View",
  };
}
