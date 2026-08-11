"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import ClientDetailModal from "./components/detail/ClientDetailModal";
import ClientFormModal from "./components/form/ClientFormModal";
import ClientsTable from "./components/ClientsTable";
import { getClients, type ClientDirectoryRow } from "./data";
import { clientFormValuesToDirectoryRow, type ClientFormValues } from "./formSchema";

export default function ClientsPage() {
  const [clients, setClients] = useState<ClientDirectoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [viewingClient, setViewingClient] = useState<ClientDirectoryRow | null>(null);
  const [deletingClient, setDeletingClient] = useState<ClientDirectoryRow | null>(null);

  useEffect(() => {
    let cancelled = false;

    getClients().then((result) => {
      if (cancelled) return;
      setClients(result);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleConfirmDelete = () => {
    if (!deletingClient) return;
    setClients((prev) => prev.filter((existing) => existing.id !== deletingClient.id));
  };

  const handleCreateClient = (values: ClientFormValues) => {
    setClients((prev) => [clientFormValuesToDirectoryRow(values), ...prev]);
  };

  const handleSaveClient = (values: ClientFormValues, original: ClientDirectoryRow) => {
    const updated = clientFormValuesToDirectoryRow(values, original);
    setClients((prev) =>
      prev.map((existing) => (existing.id === original.id ? updated : existing)),
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Client Directory">
        <Button variant="admin" onClick={() => setFormOpen(true)}>
          <Plus size={16} />
          Add Client
        </Button>
        <Button variant="admin-outline" className={"text-secondary"}>
          <ExportIcon size={16} />
          Export List
        </Button>
      </PageHeading>

      <ClientsTable
        data={clients}
        loading={loading}
        onView={(client) => setViewingClient(client)}
        onEdit={(client) => setViewingClient(client)}
        onDelete={setDeletingClient}
      />

      <ClientFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        onCreateClient={handleCreateClient}
      />

      <ClientDetailModal
        client={viewingClient}
        onOpenChange={(open) => {
          if (!open) setViewingClient(null);
        }}
        onSave={handleSaveClient}
      />

      <ConfirmDialog
        open={deletingClient !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingClient(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingClient?.name ?? "this client"}?`}
        description="This will permanently remove this client record, including their daily logs, care plan, and family portal access. This action cannot be undone."
        confirmLabel="Delete Client"
      />
    </div>
  );
}
