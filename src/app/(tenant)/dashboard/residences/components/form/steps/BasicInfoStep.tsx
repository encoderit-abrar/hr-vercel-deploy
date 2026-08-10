import {
  Building2,
  CircleCheck,
  ClipboardList,
  Clock,
  Home,
  Lightbulb,
  MapPin,
  ShieldCheck,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";

import PhoneField from "@/components/shared/form/PhoneField";
import TextField from "@/components/shared/form/TextField";
import ModalSection from "@/components/shared/modal/ModalSection";
import type { ResidenceType } from "../../../data";
import {
  LIFECYCLE_STATUS_OPTIONS,
  RESIDENCE_TYPE_OPTIONS,
  type ResidenceFormValues,
  type ResidenceLifecycleStatus,
} from "../../../formSchema";
import SelectableCardGroup, {
  type SelectableCardTone,
} from "../SelectableCardGroup";

export interface StepProps {
  control: Control<ResidenceFormValues>;
  register: UseFormRegister<ResidenceFormValues>;
  errors: FieldErrors<ResidenceFormValues>;
}

const RESIDENCE_TYPE_ICON_COMPONENTS: Record<ResidenceType, LucideIcon> = {
  "Assisted Living": ShieldCheck,
  "Skilled Nursing": ClipboardList,
  "Memory Care": Lightbulb,
  "Independent Living": MapPin,
  "Group Home": Home,
};

const RESIDENCE_TYPE_ICONS: Record<ResidenceType, ReactNode> =
  Object.fromEntries(
    Object.entries(RESIDENCE_TYPE_ICON_COMPONENTS).map(([type, Icon]) => [
      type,
      <Icon key={type} size={16} />,
    ]),
  ) as Record<ResidenceType, ReactNode>;

const RESIDENCE_TYPE_TONES: Record<ResidenceType, SelectableCardTone> = {
  "Assisted Living": "teal",
  "Skilled Nursing": "danger",
  "Memory Care": "purple",
  "Independent Living": "warning",
  "Group Home": "danger",
};

const LIFECYCLE_STATUS_ICONS: Record<ResidenceLifecycleStatus, ReactNode> = {
  Active: <CircleCheck size={18} />,
  Pending: <Clock size={18} />,
  Inactive: <XCircle size={18} />,
};

const LIFECYCLE_STATUS_TONES: Record<
  ResidenceLifecycleStatus,
  SelectableCardTone
> = {
  Active: "success",
  Pending: "warning",
  Inactive: "danger",
};

export default function BasicInfoStep({
  control,
  register,
  errors,
}: StepProps) {
  return (
    <>
      <ModalSection
        icon={<Building2 size={16} />}
        iconClassName="bg-[#E4F3F2] text-secondary"
        title="Basic Information"
        description="Identify the residence and set its operational status."
      >
        <TextField
          label="Residence Name"
          required
          placeholder="e.g. Sunrise House"
          error={errors.name?.message}
          containerClassName="sm:col-span-2"
          {...register("name")}
        />
        <PhoneField label="Phone Number" {...register("phone")} />
        <PhoneField
          label="Emergency Contact Number"
          {...register("emergencyContact")}
        />
        <TextField
          label="Email Address"
          type="email"
          placeholder="name@acmecare.com"
          error={errors.email?.message}
          containerClassName="sm:col-span-2"
          {...register("email")}
        />
      </ModalSection>

      <ModalSection
        icon={<Home size={16} />}
        iconClassName="bg-[#EAF0F9] text-[#2A5DA6]"
        title="Residence Type"
        description="Determines default care workflows and compliance rules."
        contentClassName="grid-cols-1 sm:grid-cols-1"
      >
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <SelectableCardGroup
              options={RESIDENCE_TYPE_OPTIONS.map((option) => ({
                value: option.value,
                label: option.label,
                description: option.description,
                icon: RESIDENCE_TYPE_ICONS[option.value],
                tone: RESIDENCE_TYPE_TONES[option.value],
              }))}
              value={field.value}
              onChange={(next) => field.onChange(next as ResidenceType)}
              columns={2}
            />
          )}
        />
      </ModalSection>

      <ModalSection
        icon={<ShieldCheck size={16} />}
        iconClassName="bg-success-bg text-success"
        title="Status"
        description="Set whether the residence is live and accepting clients."
        contentClassName="grid-cols-1 sm:grid-cols-1"
      >
        <Controller
          name="lifecycleStatus"
          control={control}
          render={({ field }) => (
            <SelectableCardGroup
              options={LIFECYCLE_STATUS_OPTIONS.map((option) => ({
                ...option,
                icon: LIFECYCLE_STATUS_ICONS[option.value],
                tone: LIFECYCLE_STATUS_TONES[option.value],
              }))}
              value={field.value}
              onChange={(next) =>
                field.onChange(next as ResidenceLifecycleStatus)
              }
              variant="status"
            />
          )}
        />
      </ModalSection>
    </>
  );
}
