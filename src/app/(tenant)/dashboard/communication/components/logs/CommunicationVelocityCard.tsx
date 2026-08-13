"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis } from "recharts";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import type { COMMUNICATION_VELOCITY } from "../../data";

export default function CommunicationVelocityCard({ points }: { points: typeof COMMUNICATION_VELOCITY }) {
  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Communication Velocity</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">Total communications logged per day · last 7 days</span>
        </div>
        <Tags variant="cyan" size="sm">Weekly</Tags>
      </div>

      <div className="h-[180px] w-full p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={points} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "var(--muted-foreground)" }} />
            <Bar dataKey="value" fill="var(--secondary)" radius={[6, 6, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
