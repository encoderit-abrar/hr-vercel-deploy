"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import {
  createEmptyPermissions,
  INITIAL_ROLES,
  PERMISSION_MODULES,
  type Role,
} from "./data";
import PermissionsMatrixView from "./components/PermissionsMatrixView";
import RoleFormModal from "./components/RoleFormModal";
import RolesTable from "./components/RolesTable";
import RolesTabs, { type RolesTabId } from "./components/RolesTabs";

interface RoleModalState {
  mode: "create" | "edit";
  role?: Role;
}

function fullyEnabledPermissions(): Role["permissions"] {
  const permissions = createEmptyPermissions();
  for (const permissionModule of PERMISSION_MODULES) {
    permissions[permissionModule.id] = {
      view: true,
      create: true,
      edit: true,
      delete: true,
    };
  }
  return permissions;
}

export default function RolesPermissionsPage() {
  const [activeTab, setActiveTab] = useState<RolesTabId>("roles");
  const [roles, setRoles] = useState<Role[]>(INITIAL_ROLES);
  const [roleModal, setRoleModal] = useState<RoleModalState | null>(null);
  const [deletingRole, setDeletingRole] = useState<Role | null>(null);

  const handleEditRole = (role: Role) => {
    setRoleModal({ mode: "edit", role });
  };

  const handleSubmitRole = (role: Role, mode: "create" | "edit") => {
    setRoles((prev) =>
      mode === "edit"
        ? prev.map((existing) => (existing.id === role.id ? role : existing))
        : [...prev, role],
    );
  };

  const handleToggleEnableAll = (role: Role, enabled: boolean) => {
    setRoles((prev) =>
      prev.map((existing) =>
        existing.id === role.id
          ? {
              ...existing,
              permissions: enabled
                ? fullyEnabledPermissions()
                : createEmptyPermissions(),
            }
          : existing,
      ),
    );
  };

  const handleConfirmDelete = () => {
    if (!deletingRole) return;
    setRoles((prev) => prev.filter((existing) => existing.id !== deletingRole.id));
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Roles & Permissions">
        <Button variant="admin" onClick={() => setRoleModal({ mode: "create" })}>
          <Plus size={16} />
          Add Role
        </Button>
      </PageHeading>

      <RolesTabs value={activeTab} onChange={setActiveTab} />

      {activeTab === "roles" ? (
        <RolesTable
          data={roles}
          onEdit={handleEditRole}
          onDelete={setDeletingRole}
          onToggleEnableAll={handleToggleEnableAll}
        />
      ) : (
        <PermissionsMatrixView roles={roles} onEditRole={handleEditRole} />
      )}

      <RoleFormModal
        open={roleModal !== null}
        onOpenChange={(open) => {
          if (!open) setRoleModal(null);
        }}
        mode={roleModal?.mode ?? "create"}
        role={roleModal?.role}
        onSubmitRole={handleSubmitRole}
      />

      <ConfirmDialog
        open={deletingRole !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingRole(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingRole?.name ?? "this role"}?`}
        description="This will permanently remove this role. Users assigned to it will need to be reassigned."
        confirmLabel="Delete"
      />
    </div>
  );
}

