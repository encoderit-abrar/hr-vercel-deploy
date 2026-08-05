"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import CustomerFormModal from "./components/CustomerFormModal";
import CustomerManagementTable from "./components/CustomerManagementTable";
import CustomerViewModal from "./components/CustomerViewModal";
import { INITIAL_CUSTOMERS, type Customer } from "./data";

type ModalState =
  | { mode: "create" }
  | { mode: "edit"; customer: Customer }
  | null;

export default function TenantsPage() {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [modalState, setModalState] = useState<ModalState>(null);
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(null);

  const handleSubmitCustomer = (
    customer: Customer,
    mode: "create" | "edit",
  ) => {
    setCustomers((prev) =>
      mode === "create"
        ? [customer, ...prev]
        : prev.map((existing) => (existing.id === customer.id ? customer : existing)),
    );
  };

  const handleConfirmDelete = () => {
    if (!deletingCustomer) return;
    setCustomers((prev) =>
      prev.filter((existing) => existing.id !== deletingCustomer.id),
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Customer Management">
        <Button variant="admin" onClick={() => setModalState({ mode: "create" })}>
          <Plus size={16} />
          New Customer
        </Button>
      </PageHeading>

      <CustomerManagementTable
        data={customers}
        onView={setViewingCustomer}
        onEdit={(customer) => setModalState({ mode: "edit", customer })}
        onDelete={setDeletingCustomer}
      />

      <CustomerViewModal
        open={viewingCustomer !== null}
        onOpenChange={(open) => {
          if (!open) setViewingCustomer(null);
        }}
        customer={viewingCustomer ?? undefined}
        onEdit={(customer) => setModalState({ mode: "edit", customer })}
      />

      <CustomerFormModal
        open={modalState !== null}
        onOpenChange={(open) => {
          if (!open) setModalState(null);
        }}
        mode={modalState?.mode ?? "create"}
        customer={modalState?.mode === "edit" ? modalState.customer : undefined}
        onSubmitCustomer={handleSubmitCustomer}
      />

      <ConfirmDialog
        open={deletingCustomer !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingCustomer(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingCustomer?.name ?? "this customer"}?`}
        description="This will permanently remove the tenant organization and all of its associated data. This action cannot be undone."
        confirmLabel="Delete"
      />
    </div>
  );
}
