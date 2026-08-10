import { Check, Eye, Users } from "lucide-react";
import { Controller } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import PhoneField from "@/components/shared/form/PhoneField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { cn } from "@/lib/utils";
import {
  PORTAL_VISIBILITY_GROUPS,
  RELATIONSHIP_OPTIONS,
  VISIBLE_UPDATES_OPTIONS,
  type PortalVisibilityKey,
} from "../../../formSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./BasicInfoStep";

export default function FamilyGuardianStep({
  control,
  register,
  errors,
}: StepProps) {
  return (
    <>
      <StepHeading
        title="Family / Guardian"
        description="Capture guardian contact information and family portal access settings."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Guardian Name"
          placeholder="e.g., Mary Benson"
          {...register("guardianName")}
        />
        <Controller
          name="relationship"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Relationship"
              placeholder="Select relationship"
              options={RELATIONSHIP_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <PhoneField
          label="Phone"
          placeholder="(555) 123-4567"
          {...register("guardianPhone")}
        />
        <TextField
          label="Email"
          type="email"
          placeholder="guardian@email.com"
          error={errors.guardianEmail?.message}
          {...register("guardianEmail")}
        />
      </div>

      <Controller
        name="emergencyContact"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Emergency Contact"
            description="Notify first in emergencies"
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />
      <Controller
        name="familyPortalAccess"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Enable Family Portal Access"
            description="Grants a secure family login"
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <div className="flex flex-col gap-3 rounded-[18px] border border-border p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E4F3F2] text-secondary">
              <Eye size={16} />
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-outfit text-[14.5px] font-semibold text-foreground">
                Family Portal Visibility
              </span>
              <span className="font-outfit text-[12.5px] text-muted-foreground">
                Choose which client information family members can access
                through the portal.
              </span>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-muted px-3 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
            Portal access only
          </span>
        </div>

        <div className="flex flex-col gap-5 pt-2">
          {PORTAL_VISIBILITY_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-2.5">
              <span className="font-outfit text-[12px] font-semibold text-info uppercase tracking-wide">
                {group.label}
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <Controller
                    key={item.key}
                    name={
                      `portalVisibility.${item.key}` as `portalVisibility.${PortalVisibilityKey}`
                    }
                    control={control}
                    render={({ field }) => (
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={field.value}
                        onClick={() => field.onChange(!field.value)}
                        className={cn(
                          "grid grid-cols-[20px_1fr] gap-2.5 rounded-[13px] border p-3.5 pt-4 text-left transition-colors",
                          field.value
                            ? "border-[#CFE6E3] bg-[#F1F8F7]"
                            : "border-border bg-card hover:border-secondary/40",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-[6px] border",
                            field.value
                              ? "border-[#0E7C7B] bg-[#0E7C7B] text-white"
                              : "border-border bg-card text-transparent",
                          )}
                        >
                          <Check size={12} />
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <span className="font-outfit text-[13px] font-semibold text-foreground">
                            {item.title}
                          </span>
                          <span className="font-outfit text-[12px] text-muted-foreground">
                            {item.description}
                          </span>
                          {"note" in item && item.note && (
                            <span className="mt-1.5 flex items-start gap-1.5 rounded-[9px] border border-[#F3E5CB] bg-[#FEFAF3] px-2.5 py-1.5 font-outfit text-[11px] text-[#96631A]">
                              {item.note}
                            </span>
                          )}
                        </div>
                      </button>
                    )}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[18px] border border-border p-5">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F0ECFB] text-[#7656D6]">
            <Users size={16} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[14.5px] font-semibold text-foreground">
              Family Communication Settings
            </span>
            <span className="font-outfit text-[12.5px] text-muted-foreground">
              Control how the family is notified about updates.
            </span>
          </div>
        </div>

        <Controller
          name="receiveNotifications"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Receive Notifications"
              description="Send portal notifications for approved updates."
              checked={field.value}
              onCheckedChange={field.onChange}
              containerClassName="rounded-[13px] border border-border p-3.5"
              switchClassName="data-checked:bg-secondary"
            />
          )}
        />
        <Controller
          name="emergencyAlerts"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Emergency Alerts"
              description="Allow emergency-related notifications."
              checked={field.value}
              onCheckedChange={field.onChange}
              containerClassName="rounded-[13px] border border-border p-3.5"
              switchClassName="data-checked:bg-secondary"
            />
          )}
        />

        <Controller
          name="visibleUpdates"
          control={control}
          render={({ field }) => (
            <MultiSelectChips
              label="Visible Updates"
              helperText="Shown to family when portal access is on"
              options={VISIBLE_UPDATES_OPTIONS}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <TextareaField
          label="Contact Notes"
          placeholder="Add family communication notes..."
          {...register("contactNotes")}
        />
      </div>
    </>
  );
}
