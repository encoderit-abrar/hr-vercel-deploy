import { Controller } from "react-hook-form";
import { Info, Mail, Monitor, ShieldCheck, Smartphone } from "lucide-react";

import SwitchField from "@/components/shared/form/SwitchField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./PersonalInfoStep";

export default function AccountSetupStep({ control }: StepProps) {
  return (
    <>
      <StepHeading
        title="Account Setup"
        description="Grant this user access to their account."
      />

      <Controller
        name="sendInvite"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Send Invitation"
            description="Emails an invite link so the user can set their own password"
            icon={<Mail />}
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <Controller
        name="webAccess"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Web Access"
            description="Allow sign-in to the tenant admin web portal"
            icon={<Monitor />}
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <Controller
        name="mobileAccess"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Mobile Access"
            description="Allow sign-in to the companion mobile app"
            icon={<Smartphone />}
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <Controller
        name="twoFactorEnabled"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Enable Two-Factor Authentication"
            description="Require a verification code at every sign-in"
            icon={<ShieldCheck />}
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      <div className="flex items-start gap-2 rounded-[10px] bg-muted/50 p-3.5">
        <Info size={14} className="mt-0.5 shrink-0 text-muted-foreground" />
        <span className="font-outfit text-[12px] text-muted-foreground">
          User accounts are invite-only — there is no manual password or
          username setup. If invitation is left off, an invite can be sent
          later from the user profile.
        </span>
      </div>
    </>
  );
}
