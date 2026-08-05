"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2 } from "lucide-react";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import PhoneField from "@/components/shared/form/PhoneField";
import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Customer } from "../data";
import {
  ACCOUNT_OWNER_OPTIONS,
  COUNTRY_OPTIONS,
  createEmptyCustomerFormValues,
  customerFormSchema,
  customerToFormValues,
  formValuesToCustomer,
  generateTemporaryPassword,
  generateTenantId,
  INDUSTRY_OPTIONS,
  PLAN_OPTIONS,
  PRIORITY_OPTIONS,
  REGION_OPTIONS,
  SUPPORT_TIER_OPTIONS,
  US_STATE_OPTIONS,
  type CustomerFormValues,
} from "./customerFormSchema";

export interface CustomerFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  customer?: Customer;
  onSubmitCustomer: (customer: Customer, mode: "create" | "edit") => void;
}

function SectionNumber({ n }: { n: number }) {
  return <span className="font-outfit text-[13px] font-bold">{n}</span>;
}

function FieldGroupLabel({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <span className="font-outfit text-[13px] font-medium text-foreground">
      {children}
      {required && <span className="text-critical"> *</span>}
    </span>
  );
}

function PlanCardGroup({
  value,
  onChange,
}: {
  value: CustomerFormValues["plan"];
  onChange: (value: CustomerFormValues["plan"]) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {PLAN_OPTIONS.map((plan) => {
        const isActive = plan.value === value;
        return (
          <button
            key={plan.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(plan.value)}
            className={cn(
              "flex flex-col items-start gap-1 rounded-[12px] border px-3.5 py-3 text-left transition-colors",
              isActive
                ? "border-secondary bg-secondary/5"
                : "border-border hover:border-secondary/50",
            )}
          >
            <span className="font-outfit text-[13.5px] font-semibold text-foreground">
              {plan.label}
            </span>
            <span className="font-outfit text-[15px] font-bold text-primary">
              {plan.price}
            </span>
            <span className="font-outfit text-[11.5px] text-muted-foreground">
              {plan.seats}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function CustomerFormModal({
  open,
  onOpenChange,
  mode,
  customer,
  onSubmitCustomer,
}: CustomerFormModalProps) {
  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: createEmptyCustomerFormValues(),
  });

  useEffect(() => {
    if (!open) return;
    reset(
      mode === "edit" && customer
        ? customerToFormValues(customer)
        : createEmptyCustomerFormValues(),
    );
  }, [open, mode, customer, reset]);

  const enableTrial = watch("enableTrial");

  const submitCustomer = (values: CustomerFormValues) => {
    onSubmitCustomer(
      formValuesToCustomer(values, mode === "edit" ? customer : undefined),
      mode,
    );
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    submitCustomer(getValues());
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitCustomer)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<Building2 />}
          title={mode === "create" ? "Add New Customer" : "Edit Customer"}
          badge={<Tags variant="info">Tenant Onboarding</Tags>}
          description="Create a new tenant organization, assign a primary admin, choose a plan, and configure account settings."
        />

        <ModalBody className="flex-col gap-5 bg-muted/10">
          <ModalSection
            icon={<SectionNumber n={1} />}
            title="Organization Information"
            description="Basic details about the tenant organization"
          >
            <TextField
              label="Organization Name"
              required
              placeholder="e.g. Acme Corporation"
              error={errors.organizationName?.message}
              {...register("organizationName")}
            />

            <TextField
              label="Tenant ID"
              required
              readOnly
              labelAction={
                <button
                  type="button"
                  onClick={() =>
                    setValue("tenantId", generateTenantId(), {
                      shouldDirty: true,
                    })
                  }
                  className="font-outfit text-[12.5px] font-semibold text-secondary hover:text-secondary-teal-hover"
                >
                  Regenerate
                </button>
              }
              helperText="Unique tenant identifier · Must be unique"
              error={errors.tenantId?.message}
              {...register("tenantId")}
            />

            <Controller
              name="industry"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Industry / Business Type"
                  placeholder="Select industry"
                  options={INDUSTRY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />

            <TextField
              label="Organization Email"
              required
              type="email"
              placeholder="name@company.com"
              error={errors.organizationEmail?.message}
              {...register("organizationEmail")}
            />

            <PhoneField label="Phone Number" {...register("phone")} />

            <TextField
              label="Website"
              placeholder="https://acmecorp.com"
              {...register("website")}
            />

            <TextField
              label="Address"
              containerClassName="sm:col-span-2"
              placeholder="Street address"
              {...register("address")}
            />

            <TextField label="City" placeholder="City" {...register("city")} />

            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="State / Region"
                  placeholder="Select region"
                  options={US_STATE_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />

            <TextField
              label="Postal Code"
              placeholder="ZIP / Postal"
              {...register("postalCode")}
            />

            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Country"
                  placeholder="Select country"
                  options={COUNTRY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
          </ModalSection>

          <ModalSection
            icon={<SectionNumber n={2} />}
            title="Primary Admin Information"
            description="The account owner who will manage this tenant"
          >
            <TextField
              label="Admin First Name"
              required
              placeholder="First name"
              error={errors.adminFirstName?.message}
              {...register("adminFirstName")}
            />
            <TextField
              label="Admin Last Name"
              required
              placeholder="Last name"
              error={errors.adminLastName?.message}
              {...register("adminLastName")}
            />
            <TextField
              label="Admin Email"
              required
              type="email"
              placeholder="name@company.com"
              helperText="Invitation will be sent here"
              error={errors.adminEmail?.message}
              {...register("adminEmail")}
            />
            <PhoneField label="Admin Phone" {...register("adminPhone")} />
            <TextField
              label="Job Title"
              placeholder="e.g. Operations Director"
              {...register("jobTitle")}
            />
            <TextField
              label="Username"
              placeholder="username"
              {...register("username")}
            />
            <TextField
              label="Temporary Password"
              required
              labelAction={
                <button
                  type="button"
                  onClick={() =>
                    setValue("temporaryPassword", generateTemporaryPassword(), {
                      shouldDirty: true,
                    })
                  }
                  className="font-outfit text-[12.5px] font-semibold text-secondary hover:text-secondary-teal-hover"
                >
                  Generate
                </button>
              }
              helperText="Can be auto-generated for the admin"
              error={errors.temporaryPassword?.message}
              {...register("temporaryPassword")}
            />
            <Controller
              name="sendInvitationEmail"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Send Invitation Email"
                  description="Sends login instructions to the admin"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  containerClassName="rounded-[10px] border border-border p-3.5"
                />
              )}
            />
          </ModalSection>

          <ModalSection
            icon={<SectionNumber n={3} />}
            title="Subscription & Plan Setup"
            description="Choose the plan and billing configuration"
          >
            <div className="flex flex-col gap-2 sm:col-span-2">
              <FieldGroupLabel required>Plan</FieldGroupLabel>
              <Controller
                name="plan"
                control={control}
                render={({ field }) => (
                  <PlanCardGroup value={field.value} onChange={field.onChange} />
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <FieldGroupLabel required>Billing Cycle</FieldGroupLabel>
              <Controller
                name="billingCycle"
                control={control}
                render={({ field }) => (
                  <SegmentedField
                    options={[
                      { value: "Monthly", label: "Monthly" },
                      { value: "Yearly", label: "Yearly" },
                    ]}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            <TextField
              label="Subscription Fee"
              placeholder="Amount"
              inputMode="decimal"
              {...register("subscriptionFee")}
            />

            <Controller
              name="subscriptionStartDate"
              control={control}
              render={({ field }) => (
                <DateField
                  label="Subscription Start Date"
                  required
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.subscriptionStartDate?.message}
                />
              )}
            />

            <Controller
              name="renewalDate"
              control={control}
              render={({ field }) => (
                <DateField
                  label="Renewal Date"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />

            <TextField
              label="User Limit"
              placeholder="Max users"
              inputMode="numeric"
              {...register("userLimit")}
            />

            <TextField
              label="Initial Seats / Users"
              placeholder="0"
              inputMode="numeric"
              {...register("initialSeats")}
            />

            <Controller
              name="enableTrial"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Enable Trial Period"
                  description="Trial end date appears when enabled"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  containerClassName="rounded-[10px] border border-border p-3.5"
                />
              )}
            />

            <Controller
              name="trialEndDate"
              control={control}
              render={({ field }) => (
                <DateField
                  label="Trial End Date"
                  placeholder={enableTrial ? "Select date" : "Enable trial to set"}
                  helperText="Visible only if trial enabled"
                  value={field.value}
                  onChange={field.onChange}
                  disabled={!enableTrial}
                />
              )}
            />
          </ModalSection>

          <ModalSection
            icon={<SectionNumber n={4} />}
            title="Account Status & Access"
            description="Provisioning, environment and security controls"
          >
            <div className="flex flex-col gap-2">
              <FieldGroupLabel required>Status</FieldGroupLabel>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <SegmentedField
                    options={[
                      { value: "Active", label: "Active" },
                      { value: "Trial", label: "Trial" },
                      { value: "Pending", label: "Pending" },
                      { value: "Suspended", label: "Suspended" },
                    ]}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <FieldGroupLabel>Environment</FieldGroupLabel>
              <Controller
                name="environment"
                control={control}
                render={({ field }) => (
                  <SegmentedField
                    options={[
                      { value: "Production", label: "Production" },
                      { value: "Staging", label: "Staging" },
                    ]}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            <Controller
              name="regionZone"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Region / Hosting Zone"
                  placeholder="Select region"
                  options={REGION_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />

            <Controller
              name="enableWhiteLabel"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Enable White Label"
                  description="Custom branding for this tenant"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  containerClassName="rounded-[10px] border border-border p-3.5"
                />
              )}
            />

            <Controller
              name="enableSso"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Enable SSO"
                  description="Single sign-on integration"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  containerClassName="rounded-[10px] border border-border p-3.5"
                />
              )}
            />

            <Controller
              name="require2fa"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Require 2FA for Admin"
                  description="Two-factor authentication"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  containerClassName="rounded-[10px] border border-border p-3.5"
                />
              )}
            />
          </ModalSection>

          <ModalSection
            icon={<SectionNumber n={5} />}
            title="Notes & Internal Configuration"
            description="Internal-only details for the account team"
          >
            <TextareaField
              label="Internal Notes"
              containerClassName="sm:col-span-2"
              placeholder="Add any internal notes about this account…"
              {...register("internalNotes")}
            />

            <TextField
              label="Tags"
              placeholder="e.g. priority, healthcare"
              {...register("tags")}
            />

            <Controller
              name="accountOwner"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Sales / Account Owner"
                  placeholder="Select owner"
                  options={ACCOUNT_OWNER_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />

            <Controller
              name="supportTier"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Support Tier"
                  options={SUPPORT_TIER_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />

            <Controller
              name="priorityLevel"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Priority Level"
                  options={PRIORITY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
          </ModalSection>
        </ModalBody>

        <ModalFooter
          left={
            <span className="flex items-center gap-1">
              <span className="text-critical">*</span> All fields marked with an
              asterisk are required
            </span>
          }
          right={
            <>
              <DialogClose
                render={
                  <Button type="button" variant="admin-outline" />
                }
              >
                Cancel
              </DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
              >
                Save as Draft
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                {mode === "create" ? "Create Customer" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
