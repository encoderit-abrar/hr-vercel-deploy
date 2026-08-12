"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CalendarClock, Check } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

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
import SelectField from "@/components/shared/form/SelectField";
import TextareaField from "@/components/shared/form/TextareaField";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { FamilyRequestEntry } from "../../data";
import {
  APPOINTMENT_CLIENT_OPTIONS,
  APPOINTMENT_RESIDENCE_OPTIONS,
  APPOINTMENT_STAFF_OPTIONS,
  APPOINTMENT_STATUS_OPTIONS,
  APPOINTMENT_TIME_SLOT_OPTIONS,
  APPOINTMENT_TYPE_OPTIONS,
  CLIENT_LOG_CONTEXT,
} from "../../data";
import { appointmentFormSchema, type AppointmentFormValues } from "../../appointmentFormSchema";
import AppointmentSummaryPanel from "./AppointmentSummaryPanel";
import ClientPickerField from "./ClientPickerField";
import RecentDailyLogContext from "./RecentDailyLogContext";

export interface AppointmentFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: AppointmentFormValues;
  editingRequest?: FamilyRequestEntry;
  onSave: (values: AppointmentFormValues, existing?: FamilyRequestEntry) => void;
}

function SectionNumber({ n }: { n: number }) {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[12px] font-bold text-secondary">
      {n}
    </span>
  );
}

function SectionCard({
  n,
  title,
  description,
  children,
}: {
  n: number;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
      <div className="flex items-start gap-2.5">
        <SectionNumber n={n} />
        <div className="flex flex-col gap-0.5">
          <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">{title}</h3>
          <p className="font-outfit text-[12px] text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function RecapRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">{label}</span>
      <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{value || "—"}</span>
    </div>
  );
}

export default function AppointmentFormModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingRequest,
  onSave,
}: AppointmentFormModalProps) {
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    handleSubmit,
    getValues,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting, isSubmitted },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) reset(defaultValues);
  }

  const values = watch();
  const errorCount = Object.keys(errors).length;
  const showErrorBanner = isSubmitted && errorCount > 0;
  const logEntries = values.clientId ? (CLIENT_LOG_CONTEXT[values.clientId] ?? []) : [];

  const submitAppointment = (formValues: AppointmentFormValues) => {
    onSave(formValues, editingRequest);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    onSave(getValues(), editingRequest);
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitAppointment)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<CalendarClock />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "Create Appointment" : "Edit Appointment"}
          description="Schedule a family visit or appointment, assign staff or transport, and route it for approval."
          badge={
            editingRequest ? (
              <span className="font-outfit text-[12px] font-semibold text-muted-foreground">
                {editingRequest.requestId}
              </span>
            ) : (
              <Tags variant="neutral" size="sm" shape="pill">
                Draft
              </Tags>
            )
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
                    Complete the required fields below before creating this appointment.
                  </span>
                </div>
              </div>
            )}

            <SectionCard n={1} title="Appointment Type" description="What kind of visit is this?">
              <Controller
                name="appointmentType"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Appointment Type"
                    required
                    placeholder="Select appointment type"
                    options={APPOINTMENT_TYPE_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                    error={errors.appointmentType?.message}
                  />
                )}
              />
            </SectionCard>

            <SectionCard n={2} title="Client & Residence" description="Who this appointment is for">
              <Controller
                name="clientId"
                control={control}
                render={({ field }) => (
                  <ClientPickerField
                    label="Client / Family Member"
                    required
                    options={APPOINTMENT_CLIENT_OPTIONS}
                    value={field.value}
                    error={errors.clientId?.message}
                    onSelect={(client) => {
                      field.onChange(client?.id ?? "");
                      setValue("clientName", client?.name ?? "");
                      if (client) setValue("residence", client.residence);
                    }}
                  />
                )}
              />
              <Controller
                name="residence"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Residence"
                    required
                    placeholder="Select residence"
                    options={APPOINTMENT_RESIDENCE_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                    error={errors.residence?.message}
                  />
                )}
              />
            </SectionCard>

            <SectionCard n={3} title="Assigned Staff / Transport" description="Optionally assign an escort or transport provider">
              <Controller
                name="assignedStaffId"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Assigned Staff / Transport"
                    placeholder="Select staff or transport provider"
                    options={APPOINTMENT_STAFF_OPTIONS.map((staff) => ({
                      value: staff.id,
                      label: `${staff.name} · ${staff.role}`,
                    }))}
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                      const staff = APPOINTMENT_STAFF_OPTIONS.find((entry) => entry.id === value);
                      setValue("assignedStaffName", staff ? `${staff.name} · ${staff.role}` : "");
                    }}
                    helperText="Leave unassigned if the family is arranging their own transport"
                  />
                )}
              />
            </SectionCard>

            <SectionCard n={4} title="Date & Time" description="When this appointment takes place">
              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <Controller
                  name="date"
                  control={control}
                  render={({ field }) => (
                    <DateField
                      label="Date"
                      required
                      value={field.value ? new Date(field.value) : undefined}
                      onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
                      error={errors.date?.message}
                    />
                  )}
                />
                <Controller
                  name="time"
                  control={control}
                  render={({ field }) => (
                    <SelectField
                      label="Time"
                      required
                      placeholder="Select time"
                      options={APPOINTMENT_TIME_SLOT_OPTIONS}
                      value={field.value}
                      onValueChange={field.onChange}
                      error={errors.time?.message}
                    />
                  )}
                />
              </div>
              <p className="font-outfit text-[12px] text-muted-foreground">
                Slots shown reflect {values.residence || "the residence"}&apos;s visiting hours
                {values.assignedStaffName ? ` and ${values.assignedStaffName.split(" · ")[0]}'s schedule` : ""}.
              </p>
            </SectionCard>

            <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
              <RecentDailyLogContext clientName={values.clientName} entries={logEntries} />
            </div>

            <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Appointment Notes</h3>
                <p className="font-outfit text-[12px] text-muted-foreground">
                  Anything the care team or family should know
                </p>
              </div>
              <Controller
                name="notes"
                control={control}
                render={({ field }) => (
                  <TextareaField
                    placeholder="Add any additional notes for this appointment..."
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            <SectionCard n={5} title="Appointment Summary" description="Review all details before submitting">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <RecapRow label="Appointment Type" value={values.appointmentType} />
                <RecapRow label="Residence" value={values.residence} />
                <RecapRow label="Client / Family Member" value={values.clientName ?? ""} />
                <RecapRow label="Assigned Staff / Transport" value={values.assignedStaffName || "Unassigned"} />
                <RecapRow
                  label="Date"
                  value={
                    values.date
                      ? new Date(values.date).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
                      : ""
                  }
                />
                <RecapRow label="Time" value={values.time} />
                <RecapRow label="Notes" value={values.notes || "None"} />
              </div>
            </SectionCard>

            <SectionCard n={6} title="Approval Status" description="Set the current status of this appointment">
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    {APPOINTMENT_STATUS_OPTIONS.map((option) => {
                      const isSelected = field.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={cn(
                            "flex flex-1 items-start gap-2.5 rounded-[10px] border p-3.5 text-left transition-colors",
                            isSelected
                              ? "border-secondary bg-secondary/5"
                              : "border-border bg-card hover:bg-muted/40",
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
                              isSelected ? "border-secondary bg-secondary text-white" : "border-border",
                            )}
                          >
                            {isSelected && <Check size={11} />}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                              {option.label}
                            </span>
                            <span className="font-outfit text-[11.5px] text-muted-foreground">
                              {option.description}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              <p className="font-outfit text-[12px] text-muted-foreground">
                New appointments default to Pending until a manager approves them.
              </p>
            </SectionCard>
          </ModalBodyContent>

          <ModalBodySidePanel>
            <AppointmentSummaryPanel values={values} />
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Cancel</DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
                className="border-transparent bg-[#F1F4F6] text-[#3A4A62] hover:bg-[#E3E8ED]"
              >
                Save as Draft
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                <CalendarClock size={15} />
                {mode === "create" ? "Create Appointment" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
