"use client";

import Card from "@/components/shared/Card";
import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download } from "lucide-react";
import { useState } from "react";
import {
  AUTO_LOGOUT_OPTIONS,
  type ConcurrentSessionsMode,
  type SecurityAuditEntry,
  type SecuritySettings,
} from "../data";
import SettingsPanel from "./SettingsPanel";

const CONCURRENT_SESSIONS_OPTIONS = [
  { value: "Single", label: "Single" },
  { value: "Limited", label: "Limited" },
  { value: "Unlimited", label: "Unlimited" },
];

const RESULT_VARIANT: Record<
  SecurityAuditEntry["result"],
  "success" | "danger" | "info"
> = {
  Success: "success",
  Blocked: "danger",
  Updated: "info",
};

function PolicyToggleRow({
  label,
  description,
  checked,
  onCheckedChange,
  isFirst,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  isFirst?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 py-3.5",
        !isFirst && "border-t border-c-eee",
      )}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[13px] font-semibold text-foreground">
          {label}
        </span>
        <span className="text-[12px] text-muted-foreground">
          {description}
        </span>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export interface SecurityAccessTabProps {
  value: SecuritySettings;
  onSave: (next: SecuritySettings) => void;
}

export default function SecurityAccessTab({
  value,
  onSave,
}: SecurityAccessTabProps) {
  const [draft, setDraft] = useState(value);

  return (
    <SettingsPanel
      title="Security & Access"
      description="Manage roles, permissions, and security settings."
      onReset={() => setDraft(value)}
      onSave={() => onSave(draft)}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <Card padding="p-4" shadow={false} className="min-w-0 flex-1 gap-1">
          <div className="flex flex-col gap-0.5 pb-2">
            <h4 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">
              Security Policies
            </h4>
            <p className="text-[12.5px] text-info">Account protection rules.</p>
          </div>

          <PolicyToggleRow
            isFirst
            label="Multi-Factor Authentication"
            description="Require a second factor at sign-in."
            checked={draft.multiFactorAuth}
            onCheckedChange={(checked) =>
              setDraft((prev) => ({ ...prev, multiFactorAuth: checked }))
            }
          />
          <PolicyToggleRow
            label="Strict Password Policy"
            description="12+ chars, mixed case, symbol."
            checked={draft.strictPasswordPolicy}
            onCheckedChange={(checked) =>
              setDraft((prev) => ({ ...prev, strictPasswordPolicy: checked }))
            }
          />
          <PolicyToggleRow
            label="IP Range Restriction"
            description="Limit access to approved networks."
            checked={draft.ipRangeRestriction}
            onCheckedChange={(checked) =>
              setDraft((prev) => ({ ...prev, ipRangeRestriction: checked }))
            }
          />
        </Card>

        <Card
          padding="p-4"
          shadow={false}
          className="w-full gap-4 lg:w-[320px] lg:shrink-0"
        >
          <div className="flex flex-col gap-0.5">
            <h4 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">
              Session Management
            </h4>
            <p className="text-[12.5px] text-info">Control active sessions.</p>
          </div>

          <SelectField
            label="Auto Logout Timer"
            options={AUTO_LOGOUT_OPTIONS}
            value={draft.autoLogoutTimer}
            onValueChange={(next) =>
              setDraft((prev) => ({ ...prev, autoLogoutTimer: next }))
            }
          />

          <div className="flex flex-col gap-2">
            <span className="font-outfit text-[13px] font-medium text-foreground">
              Concurrent Sessions
            </span>
            <SegmentedField
              options={CONCURRENT_SESSIONS_OPTIONS}
              value={draft.concurrentSessions}
              onChange={(next) =>
                setDraft((prev) => ({
                  ...prev,
                  concurrentSessions: next as ConcurrentSessionsMode,
                }))
              }
            />
          </div>
        </Card>
      </div>

      <Card padding="p-0" shadow={false} className="gap-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-c-eee p-4">
          <div className="flex flex-col gap-0.5">
            <h4 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">
              Security Audit Log
            </h4>
            <p className="text-[12.5px] text-info">
              Recent authentication and permission events.
            </p>
          </div>
          <Button type="button" variant="admin-outline">
            <Download size={14} />
            Export Report
          </Button>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-muted-foreground">
                  Event
                </TableHead>
                <TableHead className="font-semibold text-muted-foreground">
                  User
                </TableHead>
                <TableHead className="font-semibold text-muted-foreground">
                  IP Address
                </TableHead>
                <TableHead className="font-semibold text-muted-foreground">
                  Timestamp
                </TableHead>
                <TableHead className="font-semibold text-muted-foreground">
                  Result
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {draft.auditLog.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium text-foreground">
                    {entry.event}
                  </TableCell>
                  <TableCell className="text-foreground">
                    {entry.user}
                  </TableCell>
                  <TableCell className="text-foreground">
                    {entry.ipAddress}
                  </TableCell>
                  <TableCell className="text-foreground">
                    {entry.timestamp}
                  </TableCell>
                  <TableCell>
                    <Tags variant={RESULT_VARIANT[entry.result]}>
                      {entry.result}
                    </Tags>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </SettingsPanel>
  );
}
