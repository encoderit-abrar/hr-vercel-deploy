"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  Building2,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Contact,
  Database,
  DollarSign,
  FileText,
  LayoutDashboard,
  Layers,
  LifeBuoy,
  MapPin,
  NotebookPen,
  Package,
  PieChart,
  Pill,
  Save,
  ShieldCheck,
  Sparkles,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import { useEffect, useMemo, type ReactNode } from "react";
import { Controller, useForm, type Control, type UseFormSetValue } from "react-hook-form";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import NumberStepperField from "@/components/shared/form/NumberStepperField";
import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody, ModalBodyContent, ModalBodyNav } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogClose } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  BILLING_CYCLE_OPTIONS,
  createEmptyPlanFormValues,
  formValuesToPlan,
  PLAN_FEATURE_GROUPS,
  PLAN_STATUS_OPTIONS,
  PLAN_TYPE_OPTIONS,
  planFormSchema,
  planToFormValues,
  RESIDENCE_TYPE_OPTIONS,
  TOTAL_FEATURE_SERVICE_COUNT,
  type Plan,
  type PlanFeatureGroup,
  type PlanFormValues,
} from "../planData";

export interface PlanFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  plan?: Plan;
  onSubmitPlan: (plan: Plan, mode: "create" | "edit") => void;
}

const MODULE_ICONS: Record<string, ReactNode> = {
  dashboard: <LayoutDashboard className="size-4" />,
  residences: <Building2 className="size-4" />,
  staff: <Users className="size-4" />,
  scheduling: <CalendarClock className="size-4" />,
  attendance: <Clock className="size-4" />,
  dailyLogs: <NotebookPen className="size-4" />,
  incidents: <AlertTriangle className="size-4" />,
  medicationMar: <Pill className="size-4" />,
  inventory: <Package className="size-4" />,
  users: <UserCog className="size-4" />,
  reportsAnalytics: <PieChart className="size-4" />,
  complianceAudit: <ShieldCheck className="size-4" />,
  financePayroll: <Wallet className="size-4" />,
  documentsManagement: <FileText className="size-4" />,
  appointments: <CalendarDays className="size-4" />,
  supportTickets: <LifeBuoy className="size-4" />,
};

const CURRENCY_OPTIONS = [
  { value: "USD — US Dollar ($)", label: "USD — US Dollar ($)" },
  { value: "EUR — Euro (€)", label: "EUR — Euro (€)" },
  { value: "GBP — British Pound (£)", label: "GBP — British Pound (£)" },
];

const TRIAL_PERIOD_OPTIONS = [
  { value: "No trial", label: "No trial" },
  { value: "7 days", label: "7 days" },
  { value: "14 days", label: "14 days" },
  { value: "30 days", label: "30 days" },
];

function SectionNumber({ n }: { n: number }) {
  return <span className="font-outfit text-[13px] font-bold">{n}</span>;
}

function FieldGroupLabel({
  children,
  required,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <span className="font-outfit text-[13px] font-medium text-foreground">
      {children}
      {required && <span className="text-critical"> *</span>}
    </span>
  );
}

function CheckboxCard({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-[13px] border p-3.5 transition-colors",
        checked ? "border-secondary/30 bg-secondary/5" : "border-border bg-card",
      )}
    >
      <Checkbox checked={checked} onCheckedChange={onCheckedChange} />
      <span className="font-outfit text-[13.5px] font-medium text-foreground">
        {label}
      </span>
    </label>
  );
}

function LimitCard({
  icon,
  label,
  required,
  value,
  onChange,
  suffix,
  max,
}: {
  icon: ReactNode;
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
  max?: number;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[13px] border border-border bg-card p-3.5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-accent-foreground">
          {icon}
        </span>
        <FieldGroupLabel required={required}>{label}</FieldGroupLabel>
      </div>
      <NumberStepperField
        value={value}
        onChange={onChange}
        suffix={suffix}
        max={max}
        placeholder="Unlimited"
      />
    </div>
  );
}

function FeatureGroupAccordionItem({
  group,
  control,
  setValue,
  enabledFeatures,
}: {
  group: PlanFeatureGroup;
  control: Control<PlanFormValues>;
  setValue: UseFormSetValue<PlanFormValues>;
  enabledFeatures: Record<string, boolean>;
}) {
  const enabledCount = group.services.filter(
    (service) => enabledFeatures[service.id],
  ).length;
  const allEnabled = enabledCount === group.services.length;

  const toggleAll = () => {
    const next = !allEnabled;
    for (const service of group.services) {
      setValue(`features.${service.id}`, next, {
        shouldDirty: true,
        shouldTouch: true,
      });
    }
  };

  return (
    <AccordionItem value={group.id}>
      <AccordionHeader>
        <AccordionTrigger>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-accent text-accent-foreground">
            {MODULE_ICONS[group.id]}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-outfit text-[13.5px] font-semibold text-foreground">
              {group.label}
            </span>
            <span className="font-outfit text-[12px] text-muted-foreground">
              {enabledCount} of {group.services.length} services
            </span>
          </span>
        </AccordionTrigger>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleAll();
          }}
          className="mr-3.5 shrink-0 font-outfit text-[12px] font-semibold text-secondary hover:underline"
        >
          {allEnabled ? "Disable All" : "Enable All"}
        </button>
      </AccordionHeader>
      <AccordionPanel>
        <div className="flex flex-col gap-0.5 border-t border-border px-3.5 pt-2 pb-3.5">
          {group.services.map((service) => (
            <Controller
              key={service.id}
              name={`features.${service.id}`}
              control={control}
              render={({ field }) => (
                <label className="flex cursor-pointer items-center gap-2.5 rounded-[9px] px-2 py-2 hover:bg-muted/50">
                  <Checkbox
                    checked={Boolean(field.value)}
                    onCheckedChange={field.onChange}
                  />
                  <span className="font-outfit text-[13px] text-foreground">
                    {service.label}
                  </span>
                </label>
              )}
            />
          ))}
        </div>
      </AccordionPanel>
    </AccordionItem>
  );
}

function formatMoney(value: string) {
  const numeric = Number(value);
  if (!value || Number.isNaN(numeric)) return null;
  return numeric.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function PlanPreviewCard({ values }: { values: PlanFormValues }) {
  const enabledCount = Object.values(values.features).filter(Boolean).length;
  const monthly = formatMoney(values.monthlyPrice);
  const annual = formatMoney(values.annualPrice ?? "");

  return (
    <div className="overflow-hidden rounded-[16px] border border-border bg-card shadow-[0px_2px_8px_0px_rgba(20,40,70,0.05)]">
      <div className="flex flex-col gap-0.5 bg-[linear-gradient(149deg,#1C2E4A_0%,#24406B_100%)] p-4">
        <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-2.5 py-1 font-outfit text-[10.5px] font-bold tracking-wide text-white uppercase">
          {values.type} Plan
        </span>
        <span className="pt-2 font-outfit text-[19px] font-bold text-white">
          {values.name || "Untitled Plan"}
        </span>
        <div className="flex items-baseline gap-1.5 pt-1.5">
          <span className="font-outfit text-[28px] font-extrabold tracking-tight text-white">
            {monthly ? `$${monthly}` : "Custom"}
          </span>
          {monthly && (
            <span className="font-outfit text-[13px] text-white/70">/ month</span>
          )}
        </div>
        {annual && (
          <span className="pt-1 font-outfit text-[12px] text-white/65">
            ${annual} billed {values.billingCycle.toLowerCase()}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-3 p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Seats</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.maxSeats || "Unlimited"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Locations</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.maxLocations || "Unlimited"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Clients</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.maxClients || "Unlimited"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Storage</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.storageLimitGb ? `${values.storageLimitGb} GB` : "Unlimited"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#F0F2F5] dark:border-border px-4 py-3">
        <span className="font-outfit text-[12.5px] text-muted-foreground">
          Features enabled
        </span>
        <span className="font-outfit text-[13px] font-bold text-secondary">
          {enabledCount} of {TOTAL_FEATURE_SERVICE_COUNT}
        </span>
      </div>
    </div>
  );
}

export default function PlanFormModal({
  open,
  onOpenChange,
  mode,
  plan,
  onSubmitPlan,
}: PlanFormModalProps) {
  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    setValue,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<PlanFormValues>({
    resolver: zodResolver(planFormSchema),
    defaultValues: createEmptyPlanFormValues(),
  });

  useEffect(() => {
    if (!open) return;
    reset(mode === "edit" && plan ? planToFormValues(plan) : createEmptyPlanFormValues());
  }, [open, mode, plan, reset]);

  const values = watch();

  const checklist = useMemo(
    () => [
      { label: "Plan Information", complete: Boolean(values.name && values.type) },
      {
        label: "Pricing & Billing",
        complete: Boolean(values.monthlyPrice && values.billingCycle),
      },
      { label: "Plan Limits", complete: Boolean(values.maxSeats) },
      {
        label: "Features & Services",
        complete: Object.values(values.features).some(Boolean),
      },
      { label: "Status & Availability", complete: Boolean(values.status) },
    ],
    [values],
  );
  const completedCount = checklist.filter((item) => item.complete).length;
  const completionPercent = Math.round((completedCount / checklist.length) * 100);

  const submitPlan = (formValues: PlanFormValues) => {
    onSubmitPlan(formValuesToPlan(formValues, mode === "edit" ? plan?.id : undefined), mode);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    submitPlan({ ...getValues(), status: "Draft" });
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitPlan)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<Layers className="size-[26px]" />}
          iconClassName="size-[52px] rounded-[15px] bg-secondary text-white shadow-[0px_6px_16px_0px_rgba(20,128,123,0.28)] [&_svg]:size-[26px] sm:size-[52px] sm:rounded-[15px] sm:[&_svg]:size-[26px]"
          title={mode === "create" ? "New Plan" : "Edit Plan"}
          badge={<Tags variant="purple">Plan Builder</Tags>}
          description="Define pricing, usage limits, and feature access for a subscription plan. Configure everything below, then publish it to your catalog or save a draft."
        />

        <ModalBody unstyled className="min-h-0">
          <ModalBodyNav width="w-full lg:w-[300px]" className="gap-5 bg-[#F6F8FA] dark:bg-muted/40">
            <div className="flex flex-col gap-2">
              <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                Live Preview
              </span>
              <PlanPreviewCard values={values} />
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                Setup Checklist
              </span>
              <ul className="flex flex-col gap-0.5">
                {checklist.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-[10px] px-2 py-2"
                  >
                    {item.complete ? (
                      <CheckCircle2 className="size-4 shrink-0 text-secondary" />
                    ) : (
                      <Circle className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <span
                      className={cn(
                        "font-outfit text-[13px]",
                        item.complete ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2 rounded-[12px] border border-border bg-card p-3.5">
              <div className="flex items-center justify-between font-outfit text-[12.5px] text-muted-foreground">
                <span>Completion</span>
                <span>{completionPercent}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
              <span className="font-outfit text-[12px] text-muted-foreground">
                {completedCount} of {checklist.length} sections complete
              </span>
            </div>
          </ModalBodyNav>

          <ModalBodyContent>
            <ModalSection
              icon={<SectionNumber n={1} />}
              title="Plan Information"
              description="Name, type, and how this plan is identified."
            >
              <TextField
                label="Plan Name"
                required
                placeholder="e.g. Professional"
                error={errors.name?.message}
                {...register("name")}
              />
              <TextField
                label="Plan Code / Identifier"
                placeholder="plan_pro"
                helperText="Used in the API and billing exports."
                {...register("code")}
              />
              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldGroupLabel required>Plan Type</FieldGroupLabel>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <SegmentedField
                      options={PLAN_TYPE_OPTIONS.map((option) => ({
                        value: option,
                        label: option,
                      }))}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
              <TextareaField
                label="Plan Description"
                containerClassName="sm:col-span-2"
                placeholder="Describe who this plan is for and what makes it different."
                {...register("description")}
              />
            </ModalSection>

            <ModalSection
              icon={<SectionNumber n={2} />}
              title="Pricing & Billing"
              description="Set the price points and how customers are charged."
            >
              <TextField
                label="Monthly Price"
                required
                leadingIcon={<DollarSign />}
                placeholder="149.00"
                error={errors.monthlyPrice?.message}
                {...register("monthlyPrice")}
              />
              <TextField
                label="Annual Price"
                leadingIcon={<DollarSign />}
                placeholder="1,430.00"
                helperText="Leave blank to hide annual billing."
                {...register("annualPrice")}
              />
              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldGroupLabel required>Billing Cycle</FieldGroupLabel>
                <Controller
                  name="billingCycle"
                  control={control}
                  render={({ field }) => (
                    <SegmentedField
                      options={BILLING_CYCLE_OPTIONS.map((option) => ({
                        value: option,
                        label: option,
                      }))}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
              <Controller
                name="currency"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Currency"
                    options={CURRENCY_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="trialPeriod"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Trial Period"
                    options={TRIAL_PERIOD_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
            </ModalSection>

            <ModalSection
              icon={<SectionNumber n={3} />}
              title="Plan Limits"
              description="Cap the resources included with this plan."
            >
              <Controller
                name="maxSeats"
                control={control}
                render={({ field }) => (
                  <LimitCard
                    icon={<Users className="size-4" />}
                    label="Maximum Seats"
                    required
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="maxLocations"
                control={control}
                render={({ field }) => (
                  <LimitCard
                    icon={<MapPin className="size-4" />}
                    label="Maximum Locations"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="maxClients"
                control={control}
                render={({ field }) => (
                  <LimitCard
                    icon={<Contact className="size-4" />}
                    label="Maximum Clients"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="storageLimitGb"
                control={control}
                render={({ field }) => (
                  <LimitCard
                    icon={<Database className="size-4" />}
                    label="Storage Limit"
                    suffix="GB"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.maxSeats?.message && (
                <span className="font-outfit text-[12.5px] text-critical sm:col-span-2">
                  {errors.maxSeats.message}
                </span>
              )}
            </ModalSection>

            <ModalSection
              icon={<SectionNumber n={4} />}
              title="Features & Services"
              description="Choose which tenant-panel modules and services are unlocked for this plan."
              contentClassName="grid-cols-1 sm:grid-cols-1"
            >
              <Accordion className="flex flex-col gap-2.5">
                {PLAN_FEATURE_GROUPS.map((group) => (
                  <FeatureGroupAccordionItem
                    key={group.id}
                    group={group}
                    control={control}
                    setValue={setValue}
                    enabledFeatures={values.features}
                  />
                ))}
              </Accordion>
            </ModalSection>

            <ModalSection
              icon={<SectionNumber n={5} />}
              title="Status & Availability"
              description="Control publishing and where this plan appears."
            >
              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldGroupLabel>Status</FieldGroupLabel>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <SegmentedField
                      options={PLAN_STATUS_OPTIONS.map((option) => ({
                        value: option,
                        label: option,
                      }))}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>

              <Controller
                name="recommended"
                control={control}
                render={({ field }) => (
                  <SwitchField
                    label="Recommended Plan"
                    description='Highlight this plan with a "Recommended" badge in the catalog.'
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    containerClassName="sm:col-span-2 rounded-[13px] border border-border p-3.5"
                  />
                )}
              />

              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldGroupLabel required>Residence Type</FieldGroupLabel>
                <Controller
                  name="residenceTypes"
                  control={control}
                  render={({ field }) => (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {RESIDENCE_TYPE_OPTIONS.map((type) => {
                        const checked = field.value.includes(type);
                        return (
                          <CheckboxCard
                            key={type}
                            label={type}
                            checked={checked}
                            onCheckedChange={(next) => {
                              field.onChange(
                                next
                                  ? [...field.value, type]
                                  : field.value.filter((value) => value !== type),
                              );
                            }}
                          />
                        );
                      })}
                    </div>
                  )}
                />
                {errors.residenceTypes?.message && (
                  <span className="font-outfit text-[12.5px] text-critical">
                    {errors.residenceTypes.message}
                  </span>
                )}
              </div>
            </ModalSection>
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          left={
            <span className="flex items-center gap-1">
              <span className="text-critical">*</span> Required fields · Plans can be
              edited after creation.
            </span>
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
              >
                <Save className="size-4" />
                Save Draft
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                <Sparkles className="size-4" />
                {mode === "create" ? "Create Plan" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
