import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

import type { PlanFormValues } from "../../planData";

export interface PlanFormSectionProps {
  control: Control<PlanFormValues>;
  register: UseFormRegister<PlanFormValues>;
  errors: FieldErrors<PlanFormValues>;
}
