"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";

const ROLES = [
  { label: "Staff / Care Worker", value: 12, color: "#0E7C7B" },
  { label: "Manager", value: 4, color: "#1E3A5F" },
  { label: "HR / Training Admin", value: 3, color: "#2A5DA6" },
  { label: "Compliance Officer", value: 2, color: "#7656D6" },
  { label: "Finance / Payroll Admin", value: 2, color: "#E8A33D" },
  { label: "Additional Tenant Admin", value: 1, color: "#5C6B80" },
];

const TOTAL = ROLES.reduce((sum, role) => sum + role.value, 0);

export default function RoleBreakdownCard() {
  return (
    <Card padding="p-5" className="gap-4">
      <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">Role Breakdown</h3>

      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
        <div className="relative size-[112px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ROLES}
                dataKey="value"
                nameKey="label"
                innerRadius={38}
                outerRadius={56}
                startAngle={90}
                endAngle={-270}
                stroke="none"
                isAnimationActive={false}
              >
                {ROLES.map((role) => (
                  <Cell key={role.label} fill={role.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="font-outfit text-[18px] font-bold text-primary-navy-dark">{TOTAL}</span>
            <span className="font-outfit text-[10px] font-semibold text-muted-foreground uppercase">Users</span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-x-4 gap-y-3">
          {ROLES.map((role) => (
            <div key={role.label} className="flex items-center gap-2">
              <span
                className={cn("size-2.5 shrink-0 rounded-[3px]")}
                style={{ backgroundColor: role.color }}
              />
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-outfit text-[12px] text-muted-foreground">{role.label}</span>
                <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                  {role.value} ({Math.round((role.value / TOTAL) * 100)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
