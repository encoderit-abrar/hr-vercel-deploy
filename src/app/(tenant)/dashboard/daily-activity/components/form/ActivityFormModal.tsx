"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Activity } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody, ModalBodyContent } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { ActivityEntry } from "../../data";
import { ACTIVITY_CLIENT_OPTIONS, ACTIVITY_STAFF_OPTIONS, ACTIVITY_TYPE_OPTIONS } from "../../activityFormOptions";
import { activityFormSchema, type ActivityFormValues } from "../../activityFormSchema";
import PersonPickerField from "./PersonPickerField";

export interface ActivityFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: ActivityFormValues;
  editingActivity?: ActivityEntry;
  onSave: (values: ActivityFormValues, existing?: ActivityEntry) => void;
}

export default function ActivityFormModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingActivity,
  onSave,
}: ActivityFormModalProps) {
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ActivityFormValues>({
    resolver: zodResolver(activityFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) reset(defaultValues);
  }

  const submitActivity = (values: ActivityFormValues) => {
    onSave(values, editingActivity);
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md" isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitActivity)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<Activity />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "Add Daily Activity" : "Edit Daily Activity"}
          description="Record client activity details and staff observations."
        />

        <ModalBody unstyled>
          <ModalBodyContent className="bg-card">
            <Controller
              name="clientId"
              control={control}
              render={({ field }) => (
                <PersonPickerField
                  label="Select Client"
                  required
                  options={ACTIVITY_CLIENT_OPTIONS}
                  value={field.value}
                  error={errors.clientId?.message}
                  onSelect={(client) => {
                    field.onChange(client?.id ?? "");
                    setValue("clientName", client?.name ?? "");
                  }}
                />
              )}
            />

            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Activity Type"
                  required
                  placeholder="Select activity type"
                  options={ACTIVITY_TYPE_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                  error={errors.type?.message}
                />
              )}
            />

            <TextareaField
              label="Activity Description"
              required
              placeholder="Describe the activity performed or observation recorded..."
              error={errors.description?.message}
              {...register("description")}
            />

            <TextareaField
              label="Additional Notes (Optional)"
              placeholder="Add additional observations or comments..."
              {...register("notes")}
            />

            <Controller
              name="files"
              control={control}
              render={({ field }) => (
                <FileUploadField
                  label="Upload Document (Optional)"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  hint="PDF, DOC, JPG or PNG · up to 10MB"
                  value={field.value ?? []}
                  onChange={field.onChange}
                />
              )}
            />

            <Controller
              name="staffId"
              control={control}
              render={({ field }) => (
                <PersonPickerField
                  label="Staff Member"
                  required
                  options={ACTIVITY_STAFF_OPTIONS}
                  value={field.value}
                  error={errors.staffId?.message}
                  onSelect={(staff) => {
                    field.onChange(staff?.id ?? "");
                    setValue("staffName", staff?.name ?? "");
                  }}
                />
              )}
            />

            <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
              <TextField label="Date" required type="date" error={errors.date?.message} {...register("date")} />
              <TextField label="Time" required type="time" error={errors.time?.message} {...register("time")} />
            </div>
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Cancel</DialogClose>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                {mode === "create" ? "Save Activity" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
