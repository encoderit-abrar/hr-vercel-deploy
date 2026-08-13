"use client";

import { Controller, useWatch, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextareaField from "@/components/shared/form/TextareaField";
import type { ComplianceFindingFormValues } from "../../../complianceFindingSchema";
import {
  COMPLIANCE_CLIENT_OPTIONS,
  COMPLIANCE_RESIDENCE_OPTIONS,
  COMPLIANCE_STAFF_OPTIONS,
  FINDING_CATEGORY_OPTIONS,
  ISSUE_ORIGIN_OPTIONS,
  LINKABLE_RECORDS,
  RISK_CONTEXT_OPTIONS,
  SOURCE_RECORD_TYPE_OPTIONS,
} from "../../../complianceFormOptions";
import PersonPickerField from "../PersonPickerField";
import SeverityCardSelect from "../SeverityCardSelect";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<ComplianceFindingFormValues>;
  register: UseFormRegister<ComplianceFindingFormValues>;
  errors: FieldErrors<ComplianceFindingFormValues>;
  setValue: UseFormSetValue<ComplianceFindingFormValues>;
}

export default function FindingDetailsStep({ control, register, errors, setValue }: StepProps) {
  const description = useWatch({ control, name: "description" }) ?? "";
  const sourceRecordType = useWatch({ control, name: "sourceRecordType" });
  const recordOptions = LINKABLE_RECORDS.filter((record) => record.type === sourceRecordType).map((record) => ({
    value: record.id,
    label: record.label,
  }));

  return (
    <>
      <StepHeading title="Finding Information" description="Classify the finding and link the affected residence" />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Finding Category"
              required
              placeholder="Select category"
              options={FINDING_CATEGORY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.category?.message}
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
              options={COMPLIANCE_RESIDENCE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.residence?.message}
            />
          )}
        />
        <Controller
          name="clientId"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Related Client"
              options={COMPLIANCE_CLIENT_OPTIONS}
              value={field.value}
              onSelect={(client) => {
                field.onChange(client?.id ?? "");
                setValue("clientName", client?.name ?? "");
              }}
            />
          )}
        />
        <Controller
          name="staffIds"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Related Staff"
              options={COMPLIANCE_STAFF_OPTIONS}
              value={field.value?.[0]}
              onSelect={(staff) => field.onChange(staff ? [staff.id] : [])}
            />
          )}
        />
      </div>

      <StepHeading title="Source Record" description="Trace the finding back to the record where the risk originated" />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="sourceRecordType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Related Record Type"
              required
              placeholder="Select record type"
              options={SOURCE_RECORD_TYPE_OPTIONS}
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                setValue("sourceRecordId", "");
              }}
              error={errors.sourceRecordType?.message}
            />
          )}
        />
        <Controller
          name="sourceRecordId"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Related Record"
              required
              placeholder="Select related record"
              options={recordOptions}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.sourceRecordId?.message}
              helperText="Filtered to selected record type"
            />
          )}
        />
        <Controller
          name="issueOrigin"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Issue Origin"
              required
              placeholder="Select issue origin"
              options={ISSUE_ORIGIN_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.issueOrigin?.message}
              containerClassName="sm:col-span-2"
            />
          )}
        />
      </div>

      <StepHeading title="Risk Assessment" description="Rate the severity and describe what makes this a compliance risk" />

      <Controller
        name="severity"
        control={control}
        render={({ field }) => <SeverityCardSelect value={field.value} onChange={field.onChange} error={errors.severity?.message} />}
      />

      <Controller
        name="riskContext"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Risk Context"
            required
            placeholder="Select the regulatory domain"
            options={RISK_CONTEXT_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
            error={errors.riskContext?.message}
          />
        )}
      />

      <TextareaField
        label="Issue Description"
        required
        placeholder="Describe the compliance risk in detail..."
        error={errors.description?.message}
        helperText={`${description.length} / 2000 characters`}
        {...register("description")}
      />
    </>
  );
}
