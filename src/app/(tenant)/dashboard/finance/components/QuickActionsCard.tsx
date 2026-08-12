import { BarChart3, CheckSquare, Download, PlusCircle, Zap } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";

type ActionTone = "secondary" | "success" | "purple" | "warning";

const TONE_STYLES: Record<ActionTone, { bg: string; text: string }> = {
  secondary: { bg: "bg-secondary/10", text: "text-secondary" },
  success: { bg: "bg-success-bg", text: "text-success" },
  purple: { bg: "bg-[#F1EAFE] dark:bg-[#241c3b]", text: "text-[#7656D6] dark:text-[#9b85e0]" },
  warning: { bg: "bg-warning-bg", text: "text-warning" },
};

const ACTIONS: { id: string; label: string; icon: typeof CheckSquare; tone: ActionTone }[] = [
  { id: "approve-timesheets", label: "Approve Timesheets", icon: CheckSquare, tone: "success" },
  { id: "export-payroll", label: "Export Payroll", icon: Download, tone: "secondary" },
  { id: "add-adjustment", label: "Add Adjustment", icon: PlusCircle, tone: "warning" },
  { id: "view-reports", label: "View Reports", icon: BarChart3, tone: "purple" },
];

export interface QuickActionsCardProps {
  onSelectAction: (actionId: string) => void;
}

export default function QuickActionsCard({ onSelectAction }: QuickActionsCardProps) {
  return (
    <Card padding="p-0" className="gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <Zap size={16} className="text-primary-navy-dark" />
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Quick Actions</h3>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
        {ACTIONS.map((action) => {
          const styles = TONE_STYLES[action.tone];
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onSelectAction(action.id)}
              className="flex flex-col items-center gap-2 rounded-[12px] border border-border p-3 text-center transition-colors hover:bg-muted"
            >
              <span className={cn("flex size-9 items-center justify-center rounded-[10px]", styles.bg, styles.text)}>
                <Icon size={16} />
              </span>
              <span className="font-outfit text-[11.5px] font-semibold text-foreground">{action.label}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
