import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextareaField from "@/components/shared/form/TextareaField";
import {
  ESCALATION_CONTACT_OPTIONS,
  NOTIFICATION_CHANNEL_OPTIONS,
  REMINDER_TIMING_OPTIONS,
} from "../../../shiftFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ShiftInformationStep";

export default function NotificationsStep({ control, register }: StepProps) {
  const channels = useWatch({ control, name: "notificationChannels" }) ?? [];

  return (
    <>
      <StepHeading
        title="Notifications"
        description="Choose who gets notified about this shift and how."
      />

      <Controller
        name="notifyAssignedStaff"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Notify assigned staff"
            description="Send a confirmation when this shift is assigned."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <Controller
        name="notificationChannels"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-2">
            <label className="font-outfit text-[13px] font-medium text-foreground">
              Notification Channels
            </label>
            <div className="flex flex-wrap gap-2">
              {NOTIFICATION_CHANNEL_OPTIONS.map((channel) => {
                const selected = channels.includes(channel.value);
                return (
                  <button
                    key={channel.value}
                    type="button"
                    onClick={() =>
                      field.onChange(
                        selected
                          ? channels.filter((c: string) => c !== channel.value)
                          : [...channels, channel.value],
                      )
                    }
                    className={
                      selected
                        ? "rounded-full border border-secondary/40 bg-secondary/10 px-3.5 py-1.5 font-outfit text-[12.5px] font-semibold text-secondary"
                        : "rounded-full border border-border bg-card px-3.5 py-1.5 font-outfit text-[12.5px] font-medium text-muted-foreground transition-colors hover:border-secondary/40 hover:text-secondary"
                    }
                  >
                    {channel.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="reminderTiming"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Reminder Timing"
              options={REMINDER_TIMING_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="escalationContact"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Escalation Contact"
              options={ESCALATION_CONTACT_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
      </div>

      <Controller
        name="notifyOpenShiftBids"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Notify me of open-shift bids"
            description="Get alerted each time an eligible staff member bids."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <Controller
        name="sendShiftChangeAlerts"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Send shift change alerts"
            description="Notify affected staff if this shift is edited or cancelled."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <TextareaField
        label="Custom Message"
        placeholder="Add a personal note included in the notification…"
        {...register("customMessage")}
      />
    </>
  );
}
