"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import ClientFormModal from "./components/form/ClientFormModal";
import ClientsTable from "./components/ClientsTable";
import { getClients, type ClientDirectoryRow } from "./data";
import { clientFormValuesToDirectoryRow, type ClientFormValues } from "./formSchema";

export default function ClientsPage() {
  const [clients, setClients] = useState<ClientDirectoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);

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

  const handleDelete = (client: ClientDirectoryRow) => {
    setClients((prev) => prev.filter((existing) => existing.id !== client.id));
  };

  const handleCreateClient = (values: ClientFormValues) => {
    setClients((prev) => [clientFormValuesToDirectoryRow(values), ...prev]);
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
        onView={() => {}}
        onEdit={() => {}}
        onDelete={handleDelete}
      />

      <ClientFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        onCreateClient={handleCreateClient}
      />
    </div>
  );
}
