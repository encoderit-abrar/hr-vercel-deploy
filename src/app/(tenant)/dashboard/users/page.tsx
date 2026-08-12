"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import UserDetailModal from "./components/detail/UserDetailModal";
import UserFormModal from "./components/form/UserFormModal";
import QuickNotesCard from "./components/QuickNotesCard";
import RoleBreakdownCard from "./components/RoleBreakdownCard";
import UserStatCards from "./components/UserStatCards";
import UsersTable from "./components/UsersTable";
import { getUsers, USER_STATS, type UserDirectoryRow } from "./data";
import { userFormValuesToDirectoryRow, type UserFormValues } from "./formSchema";

export default function UsersPage() {
  const [users, setUsers] = useState<UserDirectoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingUser, setDeletingUser] = useState<UserDirectoryRow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [viewingUser, setViewingUser] = useState<UserDirectoryRow | null>(null);

  useEffect(() => {
    let cancelled = false;

    getUsers().then((result) => {
      if (cancelled) return;
      setUsers(result);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleConfirmDelete = () => {
    if (!deletingUser) return;
    setUsers((prev) => prev.filter((existing) => existing.id !== deletingUser.id));
  };

  const handleCreateUser = (values: UserFormValues) => {
    setUsers((prev) => [userFormValuesToDirectoryRow(values), ...prev]);
  };

  const handleSaveUser = (values: UserFormValues, original: UserDirectoryRow) => {
    const updated = userFormValuesToDirectoryRow(values, original);
    setUsers((prev) =>
      prev.map((existing) => (existing.id === original.id ? updated : existing)),
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Users Management">
        <Button variant="admin" onClick={() => setCreateOpen(true)}>
          <Plus size={16} />
          Add User
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export Users
        </Button>
      </PageHeading>

      <UserStatCards stats={USER_STATS} />

      <UsersTable
        data={users}
        loading={loading}
        onView={(user) => setViewingUser(user)}
        onEdit={(user) => setViewingUser(user)}
        onDelete={setDeletingUser}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RoleBreakdownCard />
        <QuickNotesCard />
      </div>

      <ConfirmDialog
        open={deletingUser !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingUser(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingUser?.name ?? "this user"}?`}
        description="This will permanently remove this user's account, access, and compliance history. This action cannot be undone."
        confirmLabel="Delete User"
      />

      <UserFormModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreateUser={handleCreateUser}
      />

      <UserDetailModal
        user={viewingUser}
        onOpenChange={(open) => {
          if (!open) setViewingUser(null);
        }}
        onSave={handleSaveUser}
      />
    </div>
  );
}
