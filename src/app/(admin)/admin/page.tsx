import BillingInvoicesIcon from "@/components/icons/BillingInvoicesIcon";
import PlansSubscriptionsIcon from "@/components/icons/PlansSubscriptionsIcon";
import SupportTicketsIcon from "@/components/icons/SupportTicketsIcon";
import TenantsIcon from "@/components/icons/TenantsIcon";
import IconBox from "@/components/shared/IconBox";
import PageHeading from "@/components/shared/PageHeading";
import StatCard, { StatLabel } from "@/components/shared/StatCard";
import TrendIndicator from "@/components/shared/TrendIndicator";
import RecentOrganizationsCard from "./components/RecentOrganizationsCard";
import SubscriptionPlanDistributionCard from "./components/SubscriptionPlanDistributionCard";
import SystemHealthCard from "./components/SystemHealthCard";
import TenantGrowthChart from "./components/TenantGrowthChart";

const STAT_CARDS = [
  {
    label: "Total Tenants",
    value: "128",
    trend: "12.4%",
    icon: TenantsIcon,
    bg: "bg-info-bg",
    color: "text-info",
  },
  {
    label: "Active Subscriptions",
    value: "113",
    trend: "8.7%",
    icon: PlansSubscriptionsIcon,
    bg: "bg-[#E7F4F4] dark:bg-[#12302f]",
    color: "text-secondary",
  },
  {
    label: "Monthly Revenue",
    value: "$248,540",
    trend: "15.3%",
    icon: BillingInvoicesIcon,
    bg: "bg-tag-enterprise-bg",
    color: "text-tag-enterprise",
  },
  {
    label: "Open Support Tickets",
    value: "32",
    trend: "5.9%",
    icon: SupportTicketsIcon,
    bg: "bg-warning-bg",
    color: "text-warning-strong",
  },
] as const;

export default function SuperAdminDashboardPage() {
  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Dashboard">
        <div className="flex items-center gap-2 rounded-[10px] border border-[#E4E8ED] dark:border-border bg-[#F7F9FB] dark:bg-muted px-3 py-2">
          <span className="size-2 shrink-0 rounded-full bg-success" />
          <span className="text-[12.5px] font-medium text-info">
            Live · updated 2 min ago
          </span>
        </div>
      </PageHeading>

      <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card, index) => (
          <StatCard
            key={card.label}
            className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both transition-shadow duration-300 hover:shadow-[0px_4px_14px_0px_rgba(16,42,67,0.08)]"
            style={{ animationDelay: `${index * 60}ms` }}
            top={
              <div className="flex items-center justify-between gap-2">
                <StatLabel>{card.label}</StatLabel>
                <IconBox
                  bgColor={card.bg}
                  size="size-10"
                  className={`rounded-[10px] ${card.color}`}
                >
                  <card.icon size={18} />
                </IconBox>
              </div>
            }
            value={card.value}
            bottom={
              <TrendIndicator
                direction="up"
                value={card.trend}
                compareLabel="vs Apr 12 – May 11"
              />
            }
          />
        ))}
      </div>

      <div className="flex min-w-0 flex-col gap-[15px] lg:flex-row">
        <div className="min-w-0 lg:flex-1">
          <TenantGrowthChart />
        </div>
        <SystemHealthCard />
      </div>

      <div className="flex min-w-0 flex-col gap-[15px] lg:flex-row">
        <div className="w-full min-w-0 lg:flex-1">
          <RecentOrganizationsCard />
        </div>
        <SubscriptionPlanDistributionCard />
      </div>
    </div>
  );
}
