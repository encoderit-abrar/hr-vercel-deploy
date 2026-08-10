"use client";

import { cn } from "@/lib/utils";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const PLANS = [
  { label: "Enterprise", value: 38, percent: "29.7%", color: "#1E3A5F" },
  { label: "Professional", value: 45, percent: "35.2%", color: "#7C5CD6" },
  { label: "Standard", value: 32, percent: "25.0%", color: "#0E7C7B" },
  { label: "Basic", value: 13, percent: "10.1%", color: "#E8A33D" },
];

const TOTAL = PLANS.reduce((sum, plan) => sum + plan.value, 0);

export default function SubscriptionPlanDistributionCard() {
  return (
    <div className="flex h-full w-full shrink-0 flex-col items-stretch rounded-[10px] border border-c-eee bg-card px-[22px] py-5 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.04)] lg:w-[420px]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
          Subscription Plan Distribution
        </h3>
        <button
          type="button"
          className="cursor-pointer text-[13px] font-semibold text-secondary transition-colors hover:text-secondary-teal-hover"
        >
          View Report
        </button>
      </div>

      <div className="relative flex items-center justify-center py-8">
        <div className="relative size-[132px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PLANS}
                dataKey="value"
                nameKey="label"
                innerRadius={46}
                outerRadius={66}
                startAngle={90}
                endAngle={-270}
                stroke="none"
                isAnimationActive={false}
              >
                {PLANS.map((plan) => (
                  <Cell key={plan.label} fill={plan.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="font-heading text-2xl font-bold text-primary-navy-dark">
              {TOTAL}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-info">
              Total Tenants
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 border-b border-[#EEF1F4] dark:border-border pb-2.5 text-[11px] font-medium text-info">
        <span>Tenants</span>
        <span>%</span>
      </div>

      <div className="flex flex-col">
        {PLANS.map((plan, index) => (
          <div
            key={plan.label}
            className={cn(
              "flex items-center justify-between gap-3 py-2.5",
              index !== PLANS.length - 1 && "border-b border-[#EEF1F4] dark:border-border",
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-[3px]"
                style={{ backgroundColor: plan.color }}
              />
              <span className="text-[13.5px] text-foreground">
                {plan.label}
              </span>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-[13.5px] font-semibold text-primary-navy-dark">
                {plan.value}
              </span>
              <span className="w-12 text-right text-[13px] text-info">
                {plan.percent}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 text-sm font-bold text-primary-navy-dark">
        <span>Total</span>
        <div className="flex items-center gap-6">
          <span>{TOTAL}</span>
          <span className="w-12 text-right">100%</span>
        </div>
      </div>
    </div>
  );
}
