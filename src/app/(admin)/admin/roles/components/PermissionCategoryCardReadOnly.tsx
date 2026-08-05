import { CheckCircle2, Circle } from "lucide-react";
import type { ReactNode } from "react";

import {
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import {
  ROLE_PERMISSION_ACTIONS,
  type ModulePermissions,
  type PermissionModuleId,
} from "../data";

export interface PermissionCategoryCardReadOnlyProps {
  moduleId: PermissionModuleId;
  label: string;
  icon: ReactNode;
  enabledActions: ModulePermissions;
}

export default function PermissionCategoryCardReadOnly({
  moduleId,
  label,
  icon,
  enabledActions,
}: PermissionCategoryCardReadOnlyProps) {
  const enabledCount = ROLE_PERMISSION_ACTIONS.filter(
    (action) => enabledActions[action.id],
  ).length;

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
      </AccordionHeader>
      <AccordionPanel>
        <div className="grid grid-cols-2 gap-1 border-t border-border px-3.5 pt-2 pb-3.5 sm:grid-cols-4">
          {ROLE_PERMISSION_ACTIONS.map((action) => {
            const checked = enabledActions[action.id];
            return (
              <span
                key={action.id}
                className="flex items-center gap-2.5 rounded-[9px] px-2 py-2"
              >
                {checked ? (
                  <CheckCircle2 className="size-4 shrink-0 text-secondary" />
                ) : (
                  <Circle className="size-4 shrink-0 text-muted-foreground/40" />
                )}
                <span
                  className={cn(
                    "font-outfit text-[13px]",
                    checked ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {action.label}
                </span>
              </span>
            );
          })}
        </div>
      </AccordionPanel>
    </AccordionItem>
  );
}
