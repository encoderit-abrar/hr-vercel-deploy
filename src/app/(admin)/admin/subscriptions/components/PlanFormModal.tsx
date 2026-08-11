"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Layers, Save, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { ModalBody, ModalBodyContent, ModalBodyNav } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import {
  createEmptyPlanFormValues,
  formValuesToPlan,
  planFormSchema,
  planToFormValues,
  type Plan,
  type PlanFormValues,
} from "../planData";
import FeaturesSection from "./planFormParts/FeaturesSection";
import LimitsSection from "./planFormParts/LimitsSection";
import PlanFormSidebar from "./planFormParts/PlanFormSidebar";
import PlanInfoSection from "./planFormParts/PlanInfoSection";
import PricingSection from "./planFormParts/PricingSection";
import StatusSection from "./planFormParts/StatusSection";

export interface PlanFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  plan?: Plan;
  onSubmitPlan: (plan: Plan, mode: "create" | "edit") => void;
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
            <PlanFormSidebar values={values} />
          </ModalBodyNav>

          <ModalBodyContent>
            <PlanInfoSection control={control} register={register} errors={errors} />
            <PricingSection control={control} register={register} errors={errors} />
            <LimitsSection control={control} register={register} errors={errors} />
            <FeaturesSection
              control={control}
              register={register}
              errors={errors}
              setValue={setValue}
              enabledFeatures={values.features}
            />
            <StatusSection control={control} register={register} errors={errors} />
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
