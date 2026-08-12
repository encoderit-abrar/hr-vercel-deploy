import { ShieldAlert } from "lucide-react";

import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ComplianceAlert, ComplianceAlertTone } from "../data";

const TONE_STYLES: Record<ComplianceAlertTone, { bg: string; text: string }> = {
  critical: { bg: "bg-critical-bg", text: "text-critical" },
  warning: { bg: "bg-warning-bg", text: "text-warning" },
  secondary: { bg: "bg-secondary/10", text: "text-secondary" },
  purple: { bg: "bg-[#F1EAFE] dark:bg-[#241c3b]", text: "text-[#7656D6] dark:text-[#9b85e0]" },
};

export interface ComplianceAlertsCardProps {
  alerts: ComplianceAlert[];
  onSelectAlert: (alert: ComplianceAlert) => void;
}

export default function ComplianceAlertsCard({ alerts, onSelectAlert }: ComplianceAlertsCardProps) {
  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <ShieldAlert size={16} className="text-primary-navy-dark" />
        <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">Compliance Alerts</h3>
      </div>

      <div className="flex flex-col">
        {alerts.map((alert, index) => {
          const styles = TONE_STYLES[alert.tone];
          return (
            <div
              key={alert.id}
              className={cn(
                "flex items-center gap-3 p-4",
                index !== alerts.length - 1 && "border-b border-border",
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[13px] font-bold",
                  styles.bg,
                  styles.text,
                )}
              >
                {alert.count}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                  {alert.count} {alert.title}
                </span>
                <span className="truncate font-outfit text-[11.5px] text-muted-foreground">{alert.description}</span>
              </div>
              <Button
                type="button"
                variant="admin-outline"
                size="sm"
                className="shrink-0 text-secondary"
                onClick={() => onSelectAlert(alert)}
              >
                {alert.actionLabel}
              </Button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
