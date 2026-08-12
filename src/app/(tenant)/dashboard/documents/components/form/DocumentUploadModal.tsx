"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, FileText, Upload } from "lucide-react";
import { useState } from "react";
import {
  Controller,
  useForm,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormSetValue,
} from "react-hook-form";

import {
  ModalBody,
  ModalBodyContent,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import DateField from "@/components/shared/form/DateField";
import FileUploadField from "@/components/shared/form/FileUploadField";
import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { DocumentEntry } from "../../data";
import {
  DOCUMENT_ACCEPTED_FILE_CHIPS,
  DOCUMENT_CATEGORY_OPTIONS,
  DOCUMENT_CLIENT_OPTIONS,
  DOCUMENT_OWNER_TYPE_OPTIONS,
  DOCUMENT_STAFF_OPTIONS,
  DOCUMENT_USER_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
  type DocumentOwnerOption,
} from "../../data";
import {
  createEmptyDocumentFormValues,
  documentFormSchema,
  type DocumentFormValues,
} from "../../documentFormSchema";
import DocumentUploadSummaryPanel from "./DocumentUploadSummaryPanel";

export interface DocumentUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: DocumentFormValues;
  editingDocument?: DocumentEntry;
  onSave: (values: DocumentFormValues, existing?: DocumentEntry) => void;
}

const OWNER_DIRECTORY: Record<string, DocumentOwnerOption[]> = {
  Client: DOCUMENT_CLIENT_OPTIONS,
  Staff: DOCUMENT_STAFF_OPTIONS,
  User: DOCUMENT_USER_OPTIONS,
};

function OwnerRecordField({
  control,
  errors,
  setValue,
}: {
  control: Control<DocumentFormValues>;
  errors: FieldErrors<DocumentFormValues>;
  setValue: UseFormSetValue<DocumentFormValues>;
}) {
  const ownerType = useWatch({ control, name: "ownerType" });

  if (ownerType === "Other") {
    return (
      <Controller
        name="ownerName"
        control={control}
        render={({ field }) => (
          <TextField
            label="Owner Name"
            required
            placeholder="e.g. Sunrise Home"
            value={field.value}
            onChange={field.onChange}
            error={errors.ownerName?.message}
          />
        )}
      />
    );
  }

  const options = (OWNER_DIRECTORY[ownerType] ?? []).map((owner) => ({
    value: owner.id,
    label: owner.name,
  }));

  return (
    <Controller
      name="ownerId"
      control={control}
      render={({ field }) => (
        <SelectField
          label="Owner Record"
          required
          placeholder="Select an owner"
          options={options}
          value={field.value}
          onValueChange={(value) => {
            field.onChange(value);
            const owner = (OWNER_DIRECTORY[ownerType] ?? []).find((entry) => entry.id === value);
            setValue("ownerName", owner?.name ?? "");
          }}
          error={errors.ownerName?.message}
          helperText="List filters once an owner type is selected"
        />
      )}
    />
  );
}

export default function DocumentUploadModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingDocument,
  onSave,
}: DocumentUploadModalProps) {
  const [wasOpen, setWasOpen] = useState(open);
  const [submittedValues, setSubmittedValues] = useState<DocumentFormValues | null>(null);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting, isSubmitted },
  } = useForm<DocumentFormValues>({
    resolver: zodResolver(documentFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setSubmittedValues(null);
      reset(defaultValues);
    }
  }

  const values = watch();
  const errorCount = Object.keys(errors).length;
  const showErrorBanner = isSubmitted && errorCount > 0;

  const submitDocument = (formValues: DocumentFormValues) => {
    onSave(formValues, editingDocument);
    setSubmittedValues(formValues);
  };

  const handleSaveDraft = () => {
    onSave(getValues(), editingDocument);
    onOpenChange(false);
  };

  const handleUploadAnother = () => {
    setSubmittedValues(null);
    reset(createEmptyDocumentFormValues());
  };

  if (submittedValues) {
    const fileName = submittedValues.files[0]?.name ?? submittedValues.documentName;
    return (
      <Modal open={open} onOpenChange={onOpenChange} size="lg" tall>
        <div className="flex min-h-0 flex-1 flex-col">
          <ModalHeader
            icon={<CheckCircle2 />}
            iconClassName="bg-success text-white"
            title="Document Uploaded Successfully"
            badge={
              <Tags variant="success" size="sm" shape="pill">
                Complete
              </Tags>
            }
            description={`"${fileName}" has been added to ${submittedValues.ownerName || "the"} record and is now ${
              submittedValues.visibility === "Family Visible" ? "visible to family members" : "available to the team"
            }.`}
          />

          <ModalBody className="items-center justify-center">
            <div className="mx-auto flex w-full max-w-[440px] flex-col gap-5 py-4">
              <div className="overflow-hidden rounded-[14px] border border-border">
                <div className="flex flex-col gap-0 px-4 py-2">
                  {[
                    ["Document", fileName],
                    ["Owner", `${submittedValues.ownerName || "—"} · ${submittedValues.ownerType}`],
                    ["Category", submittedValues.category || "—"],
                    ["Visibility", submittedValues.visibility],
                    [
                      "Expiry Date",
                      submittedValues.expiryTrackingEnabled ? (submittedValues.expiryDate ?? "—") : "Not tracked",
                    ],
                    ["Status", "Active"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2.5 last:border-b-0 dark:border-border"
                    >
                      <span className="font-outfit text-[12px] text-[#9AA6B4]">{label}</span>
                      <span className="max-w-[60%] truncate text-right font-outfit text-[13px] font-semibold text-[#1C2E4A] dark:text-foreground">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center font-outfit text-[12px] text-muted-foreground">
                Uploaded just now by You
              </p>
            </div>
          </ModalBody>

          <ModalFooter
            right={
              <>
                <Button type="button" variant="admin-outline">
                  View Document
                </Button>
                <Button type="button" variant="admin-outline" onClick={handleUploadAnother}>
                  Upload Another
                </Button>
                <DialogClose render={<Button type="button" variant="admin" />}>Done</DialogClose>
              </>
            }
          />
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitDocument)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<Upload />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "Add New Document" : "Edit Document"}
          description="Upload a document, assign it to an owner, and set visibility."
          badge={
            <Tags variant="neutral" size="sm" shape="pill">
              Draft
            </Tags>
          }
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyContent className="bg-card lg:flex-1">
            {showErrorBanner && (
              <div className="flex items-start gap-2.5 rounded-[12px] border border-critical/30 bg-critical-bg p-3.5">
                <AlertCircle size={16} className="mt-0.5 shrink-0 text-critical" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-outfit text-[13px] font-bold text-critical">
                    {errorCount} field{errorCount === 1 ? "" : "s"} need attention
                  </span>
                  <span className="font-outfit text-[12px] text-critical/80">
                    Complete the required fields below before uploading this document.
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
              <TextField
                label="Document Name"
                required
                placeholder="e.g. Care Plan Review — Q3 2026"
                error={errors.documentName?.message}
                {...register("documentName")}
              />

              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <Controller
                  name="ownerType"
                  control={control}
                  render={({ field }) => (
                    <SelectField
                      label="Owner Type"
                      required
                      placeholder="Select owner type"
                      options={DOCUMENT_OWNER_TYPE_OPTIONS}
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        setValue("ownerId", "");
                        setValue("ownerName", "");
                      }}
                      error={errors.ownerType?.message}
                    />
                  )}
                />
                <OwnerRecordField control={control} errors={errors} setValue={setValue} />
              </div>

              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Category"
                    placeholder="Select category"
                    options={DOCUMENT_CATEGORY_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
            </div>

            <div className="flex flex-col gap-3">
              <Controller
                name="files"
                control={control}
                render={({ field }) => (
                  <FileUploadField
                    label="Upload File"
                    required
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.heic"
                    hint="PDF, DOCX, XLSX, JPG, PNG, HEIC · up to 10MB"
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.files?.message as string | undefined}
                  />
                )}
              />
              <div className="flex flex-wrap gap-1.5">
                {DOCUMENT_ACCEPTED_FILE_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground"
                  >
                    <FileText size={11} />
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
              <TextField
                label="Document Title (optional)"
                placeholder="Display title shown to family and staff"
                {...register("documentTitle")}
              />

              <Controller
                name="visibility"
                control={control}
                render={({ field }) => (
                  <SegmentedField
                    label="Visibility"
                    required
                    options={DOCUMENT_VISIBILITY_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.visibility?.message}
                  />
                )}
              />

              <Controller
                name="expiryTrackingEnabled"
                control={control}
                render={({ field }) => (
                  <SwitchField
                    label="Expiry Tracking"
                    description="Get reminders before this document expires"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    containerClassName="rounded-[10px] border border-border p-3.5"
                    switchClassName="data-checked:bg-secondary"
                  />
                )}
              />

              {values.expiryTrackingEnabled && (
                <Controller
                  name="expiryDate"
                  control={control}
                  render={({ field }) => (
                    <DateField
                      label="Expiry Date"
                      required
                      value={field.value ? new Date(field.value) : undefined}
                      onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
                      error={errors.expiryDate?.message}
                    />
                  )}
                />
              )}
            </div>

            <TextareaField
              label="Notes (optional)"
              placeholder="Add any additional notes for this document..."
              {...register("notes")}
            />
          </ModalBodyContent>

          <ModalBodySidePanel>
            <DocumentUploadSummaryPanel values={values} />
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
                className="border-transparent bg-[#F1F4F6] text-[#3A4A62] hover:bg-[#E3E8ED]"
              >
                Save as Draft
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                <Upload size={15} />
                {mode === "create" ? "Upload Document" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
