"use client";

import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface ModalTabItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface ModalTabsProps {
  items: ModalTabItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  listClassName?: string;
  contentClassName?: string;
}

export default function ModalTabs({
  items,
  value,
  onValueChange,
  className,
  listClassName,
  contentClassName,
}: ModalTabsProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(String(next));
      }}
      orientation="horizontal"
      className={cn("gap-0", className)}
    >
      <TabsList
        variant="line"
        className={cn(
          "h-auto w-full flex-nowrap items-end justify-start gap-4 overflow-x-auto rounded-none border-b border-border bg-transparent p-0 sm:gap-5",
          listClassName,
        )}
      >
        {items.map((item) => (
          <TabsTrigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="group h-auto flex-none justify-start gap-1.5 rounded-none border-none px-0.5 pb-3 font-outfit text-[13.5px] font-medium whitespace-nowrap text-muted-foreground shadow-none after:h-[2px] after:bg-secondary group-data-horizontal/tabs:after:bottom-0 data-active:bg-transparent data-active:text-secondary dark:data-active:bg-transparent"
          >
            {item.icon}
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {items.map((item) => (
        <TabsContent
          key={item.value}
          value={item.value}
          className={cn("pt-5", contentClassName)}
        >
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
