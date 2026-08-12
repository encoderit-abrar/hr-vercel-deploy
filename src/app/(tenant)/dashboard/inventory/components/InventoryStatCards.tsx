import { AlertTriangle, Package, RotateCw, XCircle } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { InventoryStats } from "../data";

type Tone = "secondary" | "warning" | "critical" | "purple";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string; trend: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary", trend: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning", trend: "text-warning" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical", trend: "text-critical" },
  purple: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]", trend: "text-secondary" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof Package }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function InventoryStatCards({ stats }: { stats: InventoryStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="secondary" icon={Package} />}
        value={stats.totalItems.toLocaleString()}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Total Items</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.secondary.trend)}>
              {stats.totalItemsTrend}
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={AlertTriangle} />}
        value={stats.lowStockAlerts}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Low Stock Alerts</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">below threshold</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={XCircle} />}
        value={stats.expiredItems}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Expired Items</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.critical.trend)}>
              disposal required
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="purple" icon={RotateCw} />}
        value={stats.pendingReorders}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Pending Reorders</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">awaiting approval</span>
          </div>
        }
      />
    </div>
  );
}
