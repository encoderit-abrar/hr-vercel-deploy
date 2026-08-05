"use client";

import { ShieldCheck, Smartphone } from "lucide-react";
import { useState } from "react";

import Tags from "@/components/shared/Tags";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  countEnabledPermissions,
  PERMISSION_MODULES,
  TOTAL_PERMISSION_COUNT,
  type Role,
} from "../data";
import { MODULE_ICONS } from "./moduleIcons";
import PermissionCategoryCardReadOnly from "./PermissionCategoryCardReadOnly";

export interface PermissionsMatrixViewProps {
  roles: Role[];
  onEditRole: (role: Role) => void;
}

export default function PermissionsMatrixView({
  roles,
  onEditRole,
}: PermissionsMatrixViewProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<string | undefined>(
    roles[0]?.id,
  );

  const selectedRole =
    roles.find((existing) => existing.id === selectedRoleId) ?? roles[0];
  const enabledCount = selectedRole
    ? countEnabledPermissions(selectedRole.permissions)
    : 0;

  return (
    <div className="flex flex-col gap-5 lg:flex-row">
      <div className="flex shrink-0 flex-col gap-1 rounded-[10px] border border-border bg-white p-4 lg:w-[300px]">
        <h3 className="font-outfit text-[14.5px] font-semibold text-primary-navy-dark">
          Select Role
        </h3>
        <p className="pb-2 font-outfit text-[12.5px] text-muted-foreground">
          {roles.length} roles
        </p>
        <div className="flex flex-col gap-2 lg:max-h-[560px] lg:overflow-y-auto">
          {roles.map((role) => {
            const isSelected = role.id === selectedRole?.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRoleId(role.id)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-[11px] border p-3 text-left transition-colors",
                  isSelected
                    ? "border-secondary bg-secondary/5"
                    : "border-transparent bg-muted/30 hover:bg-muted/50",
                )}
              >
                <span className="flex flex-col">
                  <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                    {role.name}
                  </span>
                  <span className="font-outfit text-[12px] text-muted-foreground">
                    {role.userCount} users
                  </span>
                </span>
                <Tags variant={role.type === "staff" ? "purple" : "info"} size="sm">
                  {role.type === "staff" ? "Staff" : "User"}
                </Tags>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {selectedRole ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-border bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-accent text-accent-foreground">
                  <ShieldCheck size={18} />
                </span>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-outfit text-[16px] font-semibold text-primary-navy-dark">
                      {selectedRole.name}
                    </span>
                    <Tags variant={selectedRole.active ? "success" : "neutral"} size="sm">
                      {selectedRole.active ? "Active" : "Inactive"}
                    </Tags>
                  </div>
                  <span className="font-outfit text-[12.5px] text-muted-foreground">
                    {selectedRole.type === "staff"
                      ? "Staff role — full access within the Staff app"
                      : `Showing permissions for this role · ${enabledCount} of ${TOTAL_PERMISSION_COUNT} enabled`}
                  </span>
                </div>
              </div>
              <Button
                type="button"
                variant="admin-outline"
                onClick={() => onEditRole(selectedRole)}
              >
                Edit Role
              </Button>
            </div>

            {selectedRole.type === "user" ? (
              <Accordion
                multiple
                defaultValue={PERMISSION_MODULES.map(
                  (permissionModule) => permissionModule.id,
                )}
                className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start"
              >
                {PERMISSION_MODULES.map((permissionModule) => (
                  <PermissionCategoryCardReadOnly
                    key={permissionModule.id}
                    moduleId={permissionModule.id}
                    label={permissionModule.label}
                    icon={MODULE_ICONS[permissionModule.id]}
                    enabledActions={selectedRole.permissions[permissionModule.id]}
                  />
                ))}
              </Accordion>
            ) : (
              <div className="flex flex-col items-center gap-2 rounded-[14px] border border-dashed border-border bg-muted/20 p-10 text-center">
                <Smartphone className="size-6 text-muted-foreground" />
                <p className="max-w-[380px] font-outfit text-[13.5px] text-muted-foreground">
                  Staff roles get full access within the Staff app — no
                  permissions to configure.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center rounded-[10px] border border-dashed border-border bg-muted/20 p-10 text-center font-outfit text-[13.5px] text-muted-foreground">
            No roles yet — add a role to configure permissions.
          </div>
        )}
      </div>
    </div>
  );
}
