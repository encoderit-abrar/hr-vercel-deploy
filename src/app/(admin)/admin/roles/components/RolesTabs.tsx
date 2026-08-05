"use client";

import { ShieldCheck, Users } from "lucide-react";

import { cn } from "@/lib/utils";

export type RolesTabId = "roles" | "permissions";

const TABS: { id: RolesTabId; label: string; icon: typeof Users }[] = [
  { id: "roles", label: "Roles", icon: Users },
  { id: "permissions", label: "Permissions", icon: ShieldCheck },
];

export interface RolesTabsProps {
  value: RolesTabId;
  onChange: (tab: RolesTabId) => void;
}

export default function RolesTabs({ value, onChange }: RolesTabsProps) {
  return (
    <div className="flex items-center gap-5 border-b border-border">
      {TABS.map((tab) => {
        const isActive = tab.id === value;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex items-center gap-1.5 border-b-2 pb-3 font-outfit text-[13.5px] font-semibold transition-colors",
              isActive
                ? "border-secondary text-secondary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon size={15} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
