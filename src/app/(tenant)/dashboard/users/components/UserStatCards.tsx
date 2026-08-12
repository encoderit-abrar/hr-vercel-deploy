import { ShieldCheck, UserCheck, UserPlus, Users } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { UserStats } from "../data";

type Tone = "secondary" | "success" | "warning" | "purple";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  purple: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof Users }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function UserStatCards({ stats }: { stats: UserStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="secondary" icon={Users} />}
        value={stats.totalUsers}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Total Users</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">All registered users</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="success" icon={UserCheck} />}
        value={stats.activeUsers}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Active Users</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">{stats.activeUsersPercent}</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={UserPlus} />}
        value={stats.pendingInvitations}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Pending Invitations</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Awaiting acceptance</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="purple" icon={ShieldCheck} />}
        value={stats.twoFactorEnabledCount}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>2FA Enabled</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">{stats.twoFactorEnabledPercent}</span>
          </div>
        }
      />
    </div>
  );
}
