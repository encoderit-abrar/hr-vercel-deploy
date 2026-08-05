"use client";

import { useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import InvoiceViewModal from "./components/InvoiceViewModal";
import InvoicesTable from "./components/InvoicesTable";
import { INITIAL_INVOICES, type Invoice } from "./data";

export default function AdminBillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const [deletingInvoice, setDeletingInvoice] = useState<Invoice | null>(null);

  const handleConfirmDelete = () => {
    if (!deletingInvoice) return;
    setInvoices((prev) =>
      prev.filter((existing) => existing.id !== deletingInvoice.id),
    );
  };

  // TODO: replace with a real call to the invoice-PDF endpoint once the
  // backend route exists — this should download the generated PDF by
  // invoice id rather than build anything client-side.
  const handleDownloadInvoice = (invoice: Invoice) => {
    console.log("download invoice", invoice.invoiceId);
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Billing & Invoices" />

      <InvoicesTable
        data={invoices}
        onView={setViewingInvoice}
        onDelete={setDeletingInvoice}
        onDownload={handleDownloadInvoice}
      />

      <InvoiceViewModal
        open={viewingInvoice !== null}
        onOpenChange={(open) => {
          if (!open) setViewingInvoice(null);
        }}
        invoice={viewingInvoice ?? undefined}
        onDownload={handleDownloadInvoice}
      />

      <ConfirmDialog
        open={deletingInvoice !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingInvoice(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete invoice ${deletingInvoice?.invoiceId ?? ""}?`}
        description="This will permanently remove this invoice record. This action cannot be undone."
        confirmLabel="Delete"
      />
    </div>
  );
}
