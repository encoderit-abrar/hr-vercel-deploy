"use client";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import { SETTINGS_NAV_ITEMS, type SettingsTabId } from "./settingsNavItems";

export interface SettingsNavProps {
  value: SettingsTabId;
  onChange: (id: SettingsTabId) => void;
}

export default function SettingsNav({ value, onChange }: SettingsNavProps) {
  return (
    <>
      {/* Desktop: fixed 270px card of pill buttons, matches Figma exactly */}
      <Card
        padding="p-[10px]"
        shadow={false}
        className="hidden lg:flex lg:w-[270px] lg:shrink-0 lg:items-start lg:gap-[10px]"
      >
        {SETTINGS_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === value;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-[10px] px-3.5 py-2.5 text-left font-outfit text-[14.5px] font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-secondary hover:bg-accent",
              )}
            >
              <Icon size={16} className="shrink-0" />
              {item.label}
            </button>
          );
        })}
      </Card>

      {/* Mobile / tablet: horizontal scrollable pill tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {SETTINGS_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === value;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 font-outfit text-[13.5px] font-semibold whitespace-nowrap transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-secondary hover:bg-accent",
              )}
            >
              <Icon size={15} />
              {item.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
