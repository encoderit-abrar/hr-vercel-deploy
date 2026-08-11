import { Contact, Database, MapPin, Users } from "lucide-react";
import { Controller } from "react-hook-form";

import ModalSection from "@/components/shared/modal/ModalSection";
import LimitCard from "./LimitCard";
import SectionNumber from "./SectionNumber";
import type { PlanFormSectionProps } from "./types";

export default function LimitsSection({ control, errors }: PlanFormSectionProps) {
  return (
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
  );
}
