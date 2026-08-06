"use client";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import {
  DAILY_LOG_REMINDER_OPTIONS,
  MEDICATION_WINDOW_OPTIONS,
  SHIFT_ALERT_OPTIONS,
  type NotificationSettings,
} from "../data";
import SettingsPanel from "./SettingsPanel";

export interface NotificationsAlertsTabProps {
  value: NotificationSettings;
  onSave: (next: NotificationSettings) => void;
}

export default function NotificationsAlertsTab({
  value,
  onSave,
}: NotificationsAlertsTabProps) {
  const [draft, setDraft] = useState(value);

  const toggleCell = (
    rowId: string,
    channel: "push" | "email" | "inApp",
    checked: boolean,
  ) =>
    setDraft((prev) => ({
      ...prev,
      matrix: prev.matrix.map((row) =>
        row.id === rowId ? { ...row, [channel]: checked } : row,
      ),
    }));

  return (
    <SettingsPanel
      title="Notifications & Alerts"
      description="Configure how and when your team receives critical system updates."
      onReset={() => setDraft(value)}
      onSave={() => onSave(draft)}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <Card
          padding="p-0"
          shadow={false}
          className="min-w-0 flex-1 gap-0 overflow-hidden"
        >
          <div className="flex flex-col gap-0.5 border-b border-c-eee p-4">
            <h4 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">
              Notification Matrix
            </h4>
            <p className="text-[12.5px] text-info">
              Choose delivery channels per module.
            </p>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-semibold text-muted-foreground">
                    Module
                  </TableHead>
                  <TableHead className="text-center font-semibold text-muted-foreground">
                    Push
                  </TableHead>
                  <TableHead className="text-center font-semibold text-muted-foreground">
                    Email
                  </TableHead>
                  <TableHead className="text-center font-semibold text-muted-foreground">
                    In-App
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {draft.matrix.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {row.module}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {row.category}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={row.push}
                        onCheckedChange={(checked) =>
                          toggleCell(row.id, "push", checked === true)
                        }
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={row.email}
                        onCheckedChange={(checked) =>
                          toggleCell(row.id, "email", checked === true)
                        }
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={row.inApp}
                        onCheckedChange={(checked) =>
                          toggleCell(row.id, "inApp", checked === true)
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card
          padding="p-4"
          shadow={false}
          className="w-full gap-4 lg:w-[300px] lg:shrink-0"
        >
          <div className="flex flex-col gap-0.5">
            <h4 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">
              Alert Thresholds
            </h4>
            <p className="text-[12.5px] text-info">When alerts trigger.</p>
          </div>

          <SelectField
            label="Missed Shift Alert"
            options={SHIFT_ALERT_OPTIONS}
            value={draft.missedShiftAlert}
            onValueChange={(next) =>
              setDraft((prev) => ({ ...prev, missedShiftAlert: next }))
            }
          />
          <SelectField
            label="Late Medication Window"
            options={MEDICATION_WINDOW_OPTIONS}
            value={draft.lateMedicationWindow}
            onValueChange={(next) =>
              setDraft((prev) => ({ ...prev, lateMedicationWindow: next }))
            }
          />
          <SelectField
            label="Daily Log Reminder"
            options={DAILY_LOG_REMINDER_OPTIONS}
            value={draft.dailyLogReminder}
            onValueChange={(next) =>
              setDraft((prev) => ({ ...prev, dailyLogReminder: next }))
            }
          />

          <SwitchField
            label="Sound Alerts"
            description="Play an audible chime for critical alerts."
            checked={draft.soundAlerts}
            onCheckedChange={(checked) =>
              setDraft((prev) => ({ ...prev, soundAlerts: checked }))
            }
          />
        </Card>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <h4 className="font-outfit text-[15px] font-bold text-primary-navy-dark">
            Global Recipient Groups
          </h4>
          <p className="text-[12.5px] text-info">
            Who receives escalations across all residences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {draft.recipientGroups.map((group) => (
            <Card
              key={group.id}
              padding="p-4"
              shadow={false}
              className="gap-3"
            >
              <h5 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">
                {group.name}
              </h5>
              <p className="text-[12.5px] text-muted-foreground">
                {group.description}
              </p>
              {group.members.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {group.members.map((member) => (
                    <span
                      key={member}
                      className="rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-medium text-foreground"
                    >
                      {member}
                    </span>
                  ))}
                </div>
              )}
              <Button type="button" variant="admin-outline" className="mt-1">
                {group.id === "ai-routing" ? "Configure Routing" : "Manage"}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </SettingsPanel>
  );
}
