import { z } from "zod";

import type { DocumentEntry, DocumentExpiryTone, DocumentFileType } from "./data";

export const documentFormSchema = z
  .object({
    documentName: z.string().min(1, "Document name is required"),
    ownerType: z.enum(["Client", "Staff", "User", "Other"]),
    ownerId: z.string().optional(),
    ownerName: z.string().optional(),
    category: z.string().optional(),
    files: z.custom<File[]>().refine((files) => Array.isArray(files) && files.length > 0, {
      message: "A file must be attached before uploading",
    }),
    documentTitle: z.string().optional(),
    visibility: z.string().min(1, "Select a visibility level"),
    expiryTrackingEnabled: z.boolean(),
    expiryDate: z.string().optional(),
    notes: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (!values.ownerType) {
      ctx.addIssue({ path: ["ownerType"], code: z.ZodIssueCode.custom, message: "Owner type is required" });
      return;
    }
    if (!values.ownerName) {
      ctx.addIssue({
        path: ["ownerName"],
        code: z.ZodIssueCode.custom,
        message: "Select an owner type first",
      });
    }
    if (values.expiryTrackingEnabled && !values.expiryDate) {
      ctx.addIssue({
        path: ["expiryDate"],
        code: z.ZodIssueCode.custom,
        message: "Expiry date is required when expiry tracking is enabled",
      });
    }
  });

export type DocumentFormValues = z.infer<typeof documentFormSchema>;

export function createEmptyDocumentFormValues(): DocumentFormValues {
  return {
    documentName: "",
    ownerType: "Client",
    ownerId: "",
    ownerName: "",
    category: "",
    files: [],
    documentTitle: "",
    visibility: "Team Only",
    expiryTrackingEnabled: false,
    expiryDate: "",
    notes: "",
  };
}

function inferFileType(fileName: string): DocumentFileType {
  const extension = fileName.split(".").pop()?.toLowerCase();
  if (extension === "xlsx" || extension === "xls" || extension === "csv") return "xlsx";
  if (extension === "docx" || extension === "doc") return "docx";
  return "pdf";
}

function computeExpiryTone(expiryDate?: string): DocumentExpiryTone {
  if (!expiryDate) return "normal";
  const expiry = new Date(expiryDate);
  if (Number.isNaN(expiry.getTime())) return "normal";

  const daysUntilExpiry = Math.ceil((expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  return daysUntilExpiry <= 30 ? "warning" : "normal";
}

function formatDisplayDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

export function documentToFormValues(entry: DocumentEntry): DocumentFormValues {
  if (entry.details) return entry.details as DocumentFormValues;

  return {
    ...createEmptyDocumentFormValues(),
    documentName: entry.name,
    ownerType: entry.ownerType,
    ownerName: entry.ownerName,
    category: entry.category,
    visibility: entry.visibility,
    expiryTrackingEnabled: entry.expiryDate !== null,
    expiryDate: entry.expiryDate ?? "",
  };
}

export function formValuesToDocument(
  values: DocumentFormValues,
  existing?: DocumentEntry,
): DocumentEntry {
  const uploadedFileName = values.files[0]?.name;
  const name = values.documentTitle || uploadedFileName || values.documentName;

  return {
    id: existing?.id ?? `doc-${Date.now()}`,
    name,
    fileType: uploadedFileName ? inferFileType(uploadedFileName) : (existing?.fileType ?? "pdf"),
    ownerType: values.ownerType,
    ownerName: values.ownerName || "—",
    category: values.category || "Other",
    expiryDate: values.expiryTrackingEnabled ? formatDisplayDate(values.expiryDate) : null,
    expiryTone: values.expiryTrackingEnabled ? computeExpiryTone(values.expiryDate) : "normal",
    visibility: values.visibility as DocumentEntry["visibility"],
    uploadedBy: existing?.uploadedBy ?? "You",
    uploadedDate: existing?.uploadedDate ?? formatDisplayDate(new Date().toISOString()) ?? "",
    restricted: values.visibility === "Restricted",
    details: values,
  };
}
