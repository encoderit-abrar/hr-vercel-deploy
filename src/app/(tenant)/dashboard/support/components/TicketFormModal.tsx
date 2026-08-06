"use client";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Ticket as TicketIcon } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import type { Ticket } from "../data";
import {
  createEmptyTicketFormValues,
  formValuesToTicket,
  PRIORITY_FORM_OPTIONS,
  TICKET_TYPE_OPTIONS,
  ticketFormSchema,
  ticketToFormValues,
  type TicketFormValues,
} from "./ticketFormSchema";

function SectionNumber({ n }: { n: number }) {
  return <span className="font-outfit text-[13px] font-bold">{n}</span>;
}

export interface TicketFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  ticket?: Ticket;
  allTickets: Ticket[];
  onSubmitTicket: (ticket: Ticket, mode: "create" | "edit") => void;
}

export default function TicketFormModal({
  open,
  onOpenChange,
  mode,
  ticket,
  allTickets,
  onSubmitTicket,
}: TicketFormModalProps) {
  const [attachments, setAttachments] = useState<File[]>([]);
  const [resetKey, setResetKey] = useState<string | null>(null);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketFormSchema),
    defaultValues: createEmptyTicketFormValues(),
  });

  const currentKey = open ? `${mode}:${ticket?.id ?? "new"}` : null;
  if (currentKey !== null && currentKey !== resetKey) {
    setResetKey(currentKey);
    reset(
      mode === "edit" && ticket
        ? ticketToFormValues(ticket)
        : createEmptyTicketFormValues(),
    );
    setAttachments([]);
  }

  const submitTicket = (values: TicketFormValues) => {
    onSubmitTicket(
      formValuesToTicket(values, mode, attachments, allTickets, ticket),
      mode,
    );
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitTicket)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<TicketIcon />}
          title={mode === "create" ? "Add New Ticket" : "Edit Ticket"}
          description={
            mode === "create"
              ? "Create a new support ticket for issues, requests, or system alerts."
              : "Update the ticket details below."
          }
        />

        <ModalBody className="flex-col gap-5 bg-muted/10">
          <ModalSection
            icon={<SectionNumber n={1} />}
            title="Ticket Information"
            description="What the issue or request is about"
            contentClassName="grid-cols-1 sm:grid-cols-1"
          >
            <TextField
              label="Subject"
              required
              placeholder="Brief summary of the issue or request"
              error={errors.subject?.message}
              {...register("subject")}
            />

            <Controller
              name="ticketType"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Ticket Type"
                  required
                  placeholder="Select type…"
                  options={TICKET_TYPE_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                  error={errors.ticketType?.message}
                />
              )}
            />

            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <SegmentedField
                  label="Priority"
                  required
                  options={PRIORITY_FORM_OPTIONS}
                  value={field.value}
                  onChange={(value) =>
                    field.onChange(value as TicketFormValues["priority"])
                  }
                />
              )}
            />

            <TextareaField
              label="Description"
              required
              placeholder="Describe the issue, steps to reproduce, and expected outcome…"
              error={errors.description?.message}
              {...register("description")}
            />
          </ModalSection>

          {mode === "create" && (
            <ModalSection
              icon={<SectionNumber n={2} />}
              title="Message"
              contentClassName="grid-cols-1 sm:grid-cols-1"
            >
              <TextareaField
                label="Write Message"
                placeholder="Add any additional message for the support team…"
                {...register("message")}
              />
            </ModalSection>
          )}

          {mode === "create" && (
            <ModalSection
              icon={<SectionNumber n={3} />}
              title="Attachments"
              contentClassName="grid-cols-1 sm:grid-cols-1"
            >
              <FileUploadField
                multiple
                accept=".pdf,.png,.jpg,.jpeg,.docx"
                hint="Supports PDF, PNG, JPG, DOCX · up to 10MB each · multiple files"
                value={attachments}
                onChange={setAttachments}
              />
            </ModalSection>
          )}

          <ModalSection
            icon={<SectionNumber n={mode === "create" ? 4 : 2} />}
            title="Additional Notes"
            contentClassName="grid-cols-1 sm:grid-cols-1"
          >
            <TextareaField
              label="Notes"
              helperText="Optional"
              placeholder="Extra instructions, context, or internal notes for the assignee…"
              {...register("notes")}
            />
          </ModalSection>
        </ModalBody>

        <ModalFooter
          left={
            <span className="flex items-center gap-1">
              <span className="text-critical">*</span> Required fields
            </span>
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                {mode === "create" && <Plus size={16} />}
                {mode === "create" ? "Create Ticket" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
