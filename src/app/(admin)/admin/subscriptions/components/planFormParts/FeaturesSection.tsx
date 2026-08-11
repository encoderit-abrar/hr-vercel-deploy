import type { UseFormSetValue } from "react-hook-form";

import { Accordion } from "@/components/ui/accordion";
import ModalSection from "@/components/shared/modal/ModalSection";
import { PLAN_FEATURE_GROUPS, type PlanFormValues } from "../../planData";
import FeatureGroupAccordionItem from "./FeatureGroupAccordionItem";
import SectionNumber from "./SectionNumber";
import type { PlanFormSectionProps } from "./types";

export default function FeaturesSection({
  control,
  setValue,
  enabledFeatures,
}: PlanFormSectionProps & {
  setValue: UseFormSetValue<PlanFormValues>;
  enabledFeatures: Record<string, boolean>;
}) {
  return (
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
            enabledFeatures={enabledFeatures}
          />
        ))}
      </Accordion>
    </ModalSection>
  );
}
