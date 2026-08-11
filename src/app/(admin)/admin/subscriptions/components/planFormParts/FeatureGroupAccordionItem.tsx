import { Controller, type Control, type UseFormSetValue } from "react-hook-form";

import {
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import type { PlanFeatureGroup, PlanFormValues } from "../../planData";
import { MODULE_ICONS } from "./constants";

export default function FeatureGroupAccordionItem({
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
