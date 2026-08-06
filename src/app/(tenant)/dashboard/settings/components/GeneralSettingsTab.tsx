"use client";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AvatarUploadField from "@/components/shared/form/AvatarUploadField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  DATE_FORMAT_OPTIONS,
  ITEMS_PER_PAGE_OPTIONS,
  SESSION_TIMEOUT_OPTIONS,
  TIME_FORMAT_OPTIONS,
  TIMEZONE_OPTIONS,
  type GeneralSettings,
  type SubscriptionDetails,
} from "../data";
import SettingsPanel from "./SettingsPanel";
import SettingsSubsection from "./SettingsSubsection";

const TOGGLE_CARD_CLASS = "rounded-[12px] border border-border px-4 py-[15px]";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function SubscriptionRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className="text-[13px] font-medium text-foreground">{value}</span>
    </div>
  );
}

export interface GeneralSettingsTabProps {
  value: GeneralSettings;
  subscription: SubscriptionDetails;
  onSave: (next: GeneralSettings) => void;
  onViewBilling: () => void;
}

export default function GeneralSettingsTab({
  value,
  subscription,
  onSave,
  onViewBilling,
}: GeneralSettingsTabProps) {
  const [draft, setDraft] = useState(value);

  const update = <K extends keyof GeneralSettings>(
    key: K,
    fieldValue: GeneralSettings[K],
  ) => setDraft((prev) => ({ ...prev, [key]: fieldValue }));

  return (
    <SettingsPanel
      title="General Settings"
      description="Configure basic platform settings and preferences."
      onReset={() => setDraft(value)}
      onSave={() => onSave(draft)}
    >
      <SettingsSubsection title="Profile">
        <AvatarUploadField
          label="Profile Picture"
          helperText="JPG or PNG · up to 5MB"
          fallback="TA"
          defaultImageUrl={draft.profilePhotoUrl}
          value={draft.profilePhotoFile ?? null}
          onChange={(file) =>
            setDraft((prev) => ({
              ...prev,
              profilePhotoFile: file ?? undefined,
              profilePhotoUrl: file ? undefined : prev.profilePhotoUrl,
            }))
          }
        />
      </SettingsSubsection>

      <SettingsSubsection title="Platform Identity">
        <TextField
          label="Platform Name"
          value={draft.platformName}
          helperText="Shown in the browser title bar and email headers."
          onChange={(e) => update("platformName", e.target.value)}
        />
        <TextField
          label="Platform URL"
          value={draft.platformUrl}
          helperText="Base URL used in system notification links."
          onChange={(e) => update("platformUrl", e.target.value)}
        />
      </SettingsSubsection>

      <SettingsSubsection title="Regional & Display">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            label="Default Timezone"
            options={TIMEZONE_OPTIONS}
            value={draft.timezone}
            onValueChange={(next) => update("timezone", next)}
          />
          <SelectField
            label="Date Format"
            options={DATE_FORMAT_OPTIONS}
            value={draft.dateFormat}
            onValueChange={(next) => update("dateFormat", next)}
          />
          <SelectField
            label="Time Format"
            options={TIME_FORMAT_OPTIONS}
            value={draft.timeFormat}
            onValueChange={(next) => update("timeFormat", next)}
          />
          <SelectField
            label="Items per Page"
            options={ITEMS_PER_PAGE_OPTIONS}
            value={draft.itemsPerPage}
            onValueChange={(next) => update("itemsPerPage", next)}
          />
        </div>

        <SelectField
          label="Session Timeout"
          helperText="Users are signed out automatically after this period of inactivity."
          options={SESSION_TIMEOUT_OPTIONS}
          value={draft.sessionTimeout}
          onValueChange={(next) => update("sessionTimeout", next)}
        />
      </SettingsSubsection>

      <SettingsSubsection title="Security & Access">
        <SwitchField
          label="Require Email Verification"
          description="New users must confirm their email before accessing the portal."
          checked={draft.requireEmailVerification}
          onCheckedChange={(checked) =>
            update("requireEmailVerification", checked)
          }
          containerClassName={TOGGLE_CARD_CLASS}
        />
        <SwitchField
          label="Allow Self Registration"
          description="Let users create accounts without an admin invite."
          checked={draft.allowSelfRegistration}
          onCheckedChange={(checked) => update("allowSelfRegistration", checked)}
          containerClassName={TOGGLE_CARD_CLASS}
        />
        <SwitchField
          label="Enable Two-Factor Authentication"
          description="Require a second verification step at sign-in for all accounts."
          checked={draft.enableTwoFactorAuth}
          onCheckedChange={(checked) => update("enableTwoFactorAuth", checked)}
          containerClassName={TOGGLE_CARD_CLASS}
        />
      </SettingsSubsection>

      <SettingsSubsection title="Subscription Details">
        <Accordion>
          <AccordionItem value="subscription">
            <AccordionHeader>
              <AccordionTrigger>
                <span className="font-outfit text-[13.5px] font-semibold text-foreground">
                  {subscription.plan} Plan ·{" "}
                  {currencyFormatter.format(subscription.amount)}/
                  {subscription.billingCycle === "Monthly" ? "mo" : "yr"}
                </span>
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>
              <div className="flex flex-col divide-y divide-border px-3.5 pb-3.5">
                <SubscriptionRow label="Plan" value={subscription.plan} />
                <SubscriptionRow label="Status" value={subscription.status} />
                <SubscriptionRow
                  label="Billing Cycle"
                  value={subscription.billingCycle}
                />
                <SubscriptionRow
                  label="Seats Used"
                  value={`${subscription.seatsUsed} of ${subscription.seatsLimit}`}
                />
                <SubscriptionRow
                  label="Amount"
                  value={`${currencyFormatter.format(subscription.amount)} / ${
                    subscription.billingCycle === "Monthly" ? "month" : "year"
                  }`}
                />
                <SubscriptionRow
                  label="Renewal Date"
                  value={subscription.renewalDate}
                />
                <SubscriptionRow
                  label="Payment Method"
                  value={subscription.paymentMethod}
                />
              </div>
              <div className="px-3.5 pb-3.5">
                <Button
                  type="button"
                  variant="admin-outline"
                  className="w-full"
                  onClick={onViewBilling}
                >
                  View Billing & Invoices
                </Button>
              </div>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </SettingsSubsection>
    </SettingsPanel>
  );
}
