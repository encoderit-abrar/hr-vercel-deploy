"use client";

import type { ReactNode } from "react";
import { Controller, type Control, type UseFormSetValue } from "react-hook-form";

import {
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ROLE_PERMISSION_ACTIONS,
  type ModulePermissions,
  type PermissionModuleId,
  type RoleFormValues,
} from "../data";

export interface PermissionCategoryCardProps {
  moduleId: PermissionModuleId;
  label: string;
  icon: ReactNode;
  control: Control<RoleFormValues>;
  setValue: UseFormSetValue<RoleFormValues>;
  enabledActions: ModulePermissions;
}

export default function PermissionCategoryCard({
  moduleId,
  label,
  icon,
  control,
  setValue,
  enabledActions,
}: PermissionCategoryCardProps) {
  const enabledCount = ROLE_PERMISSION_ACTIONS.filter(
    (action) => enabledActions[action.id],
  ).length;
  const allEnabled = enabledCount === ROLE_PERMISSION_ACTIONS.length;

  const toggleAll = () => {
    const next = !allEnabled;
    for (const action of ROLE_PERMISSION_ACTIONS) {
      setValue(`permissions.${moduleId}.${action.id}`, next, {
        shouldDirty: true,
        shouldTouch: true,
      });
    }
  };

  return (
    <AccordionItem value={moduleId}>
      <AccordionHeader>
        <AccordionTrigger>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-accent text-accent-foreground">
            {icon}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-outfit text-[13.5px] font-semibold text-foreground">
              {label}
            </span>
            <span className="font-outfit text-[12px] text-muted-foreground">
              {enabledCount} of {ROLE_PERMISSION_ACTIONS.length} permissions
            </span>
          </span>
        </AccordionTrigger>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleAll();
          }}
          className="mr-3.5 shrink-0 font-outfit text-[12px] font-semibold text-secondary hover:underline"
        >
          {allEnabled ? "Disable All" : "Enable All"}
        </button>
      </AccordionHeader>
      <AccordionPanel>
        <div className="grid grid-cols-2 gap-1 border-t border-border px-3.5 pt-2 pb-3.5 sm:grid-cols-4">
          {ROLE_PERMISSION_ACTIONS.map((action) => (
            <Controller
              key={action.id}
              name={`permissions.${moduleId}.${action.id}`}
              control={control}
              render={({ field }) => (
                <label className="flex cursor-pointer items-center gap-2.5 rounded-[9px] px-2 py-2 hover:bg-muted/50">
                  <Checkbox
                    checked={Boolean(field.value)}
                    onCheckedChange={field.onChange}
                  />
                  <span className="font-outfit text-[13px] text-foreground">
                    {action.label}
                  </span>
                </label>
              )}
            />
          ))}
        </div>
      </AccordionPanel>
    </AccordionItem>
  );
}
