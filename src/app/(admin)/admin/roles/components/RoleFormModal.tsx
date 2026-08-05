"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, Sparkles, Smartphone } from "lucide-react";
import { useEffect, useMemo, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";

import SegmentedField from "@/components/shared/form/SegmentedField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import {
  countEnabledPermissions,
  createEmptyRoleFormValues,
  formValuesToRole,
  PERMISSION_MODULES,
  roleFormSchema,
  roleToFormValues,
  TOTAL_PERMISSION_COUNT,
  type Role,
  type RoleFormValues,
} from "../data";
import { MODULE_ICONS } from "./moduleIcons";
import PermissionCategoryCard from "./PermissionCategoryCard";

export interface RoleFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  role?: Role;
  onSubmitRole: (role: Role, mode: "create" | "edit") => void;
}

function SectionNumber({ n }: { n: number }) {
  return <span className="font-outfit text-[13px] font-bold">{n}</span>;
}

function FieldGroupLabel({
  children,
  required,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <span className="font-outfit text-[13px] font-medium text-foreground">
      {children}
      {required && <span className="text-critical"> *</span>}
    </span>
  );
}

const ALL_MODULE_IDS = PERMISSION_MODULES.map((module) => module.id);

export default function RoleFormModal({
  open,
  onOpenChange,
  mode,
  role,
  onSubmitRole,
}: RoleFormModalProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: createEmptyRoleFormValues(),
  });

  useEffect(() => {
    if (!open) return;
    reset(mode === "edit" && role ? roleToFormValues(role) : createEmptyRoleFormValues());
  }, [open, mode, role, reset]);

  const values = watch();
  const isUserType = values.type === "user";
  const enabledCount = useMemo(
    () => countEnabledPermissions(values.permissions),
    [values.permissions],
  );

  const submitRole = (formValues: RoleFormValues) => {
    onSubmitRole(formValuesToRole(formValues, role), mode);
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitRole)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ShieldCheck className="size-[22px]" />}
          iconClassName="size-[44px] rounded-[12px] bg-secondary text-white [&_svg]:size-[22px]"
          title={mode === "create" ? "Add New Role" : "Edit Role"}
          description="Create a custom role and control access permissions across modules."
        />

        <ModalBody className="flex-col gap-4">
          <ModalSection
            icon={<SectionNumber n={1} />}
            title="Role Information"
            description="Name, description, and who this role is for."
          >
            <TextField
              label="Role Name"
              required
              placeholder="e.g. Care Manager, Nurse Supervisor, Billing Officer"
              error={errors.name?.message}
              {...register("name")}
            />
            <div className="flex flex-col gap-2">
              <FieldGroupLabel required>Role Type</FieldGroupLabel>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <SegmentedField
                    options={[
                      { value: "staff", label: "Staff" },
                      { value: "user", label: "User" },
                    ]}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
            <TextareaField
              label="Description"
              containerClassName="sm:col-span-2"
              placeholder="Describe the purpose and responsibilities of this role."
              {...register("description")}
            />
            <Controller
              name="active"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Active Role"
                  description="Allow users assigned to this role to access the system."
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  containerClassName="sm:col-span-2 rounded-[13px] border border-border p-3.5"
                />
              )}
            />
          </ModalSection>

          {isUserType ? (
            <ModalSection
              icon={<SectionNumber n={2} />}
              title="Permissions"
              description="Choose what this role can view, create, edit, or manage."
              contentClassName="grid-cols-1"
            >
              <Accordion multiple defaultValue={ALL_MODULE_IDS} className="flex flex-col gap-2.5">
                {PERMISSION_MODULES.map((permissionModule) => (
                  <PermissionCategoryCard
                    key={permissionModule.id}
                    moduleId={permissionModule.id}
                    label={permissionModule.label}
                    icon={MODULE_ICONS[permissionModule.id]}
                    control={control}
                    setValue={setValue}
                    enabledActions={values.permissions[permissionModule.id]}
                  />
                ))}
              </Accordion>
            </ModalSection>
          ) : (
            <div className="flex flex-col items-center gap-2 rounded-[14px] border border-dashed border-border bg-muted/20 p-8 text-center">
              <Smartphone className="size-6 text-muted-foreground" />
              <p className="max-w-[380px] font-outfit text-[13.5px] text-muted-foreground">
                Staff roles get full access within the Staff app — no
                permissions to configure. Switch this role to{" "}
                <span className="font-semibold text-foreground">User</span> to
                grant limited web + app access instead.
              </p>
            </div>
          )}
        </ModalBody>

        <ModalFooter
          left={
            isUserType
              ? `${enabledCount} of ${TOTAL_PERMISSION_COUNT} permissions selected`
              : undefined
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                <Sparkles className="size-4" />
                {mode === "create" ? "Save Role" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
