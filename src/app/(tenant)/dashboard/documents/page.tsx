"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import ComplianceAlertsCard from "./components/ComplianceAlertsCard";
import DocumentCategoriesCard from "./components/DocumentCategoriesCard";
import DocumentDetailModal from "./components/detail/DocumentDetailModal";
import DocumentUploadModal from "./components/form/DocumentUploadModal";
import DocumentRegistryTable from "./components/DocumentRegistryTable";
import DocumentStatCards from "./components/DocumentStatCards";
import {
  COMPLIANCE_ALERTS,
  DOCUMENT_CATEGORY_BREAKDOWN,
  DOCUMENT_ENTRIES,
  DOCUMENT_STATS,
  type DocumentEntry,
} from "./data";
import {
  createEmptyDocumentFormValues,
  documentToFormValues,
  formValuesToDocument,
  type DocumentFormValues,
} from "./documentFormSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: DocumentFormValues;
  editingDocument?: DocumentEntry;
}

export default function DocumentsManagementPage() {
  const [documents, setDocuments] = useState<DocumentEntry[]>(DOCUMENT_ENTRIES);
  const [deletingDocument, setDeletingDocument] = useState<DocumentEntry | null>(null);
  const [viewingDocument, setViewingDocument] = useState<DocumentEntry | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  const openCreate = () => {
    setFormModal({ mode: "create", defaultValues: createEmptyDocumentFormValues() });
  };

  const openEdit = (document: DocumentEntry) => {
    setFormModal({ mode: "edit", defaultValues: documentToFormValues(document), editingDocument: document });
  };

  const handleSave = (values: DocumentFormValues, existing?: DocumentEntry) => {
    const updated = formValuesToDocument(values, existing);
    setDocuments((prev) =>
      existing ? prev.map((doc) => (doc.id === existing.id ? updated : doc)) : [updated, ...prev],
    );
  };

  const handleConfirmDelete = () => {
    if (!deletingDocument) return;
    setDocuments((prev) => prev.filter((existing) => existing.id !== deletingDocument.id));
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Documents Management">
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Upload Document
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export
        </Button>
      </PageHeading>

      <DocumentStatCards stats={DOCUMENT_STATS} />

      <DocumentRegistryTable
        data={documents}
        totalCount={DOCUMENT_STATS.totalDocuments}
        onView={setViewingDocument}
        onEdit={openEdit}
        onDelete={setDeletingDocument}
      />

      <div className="flex flex-col gap-4 lg:flex-row">
        <DocumentCategoriesCard
          categories={DOCUMENT_CATEGORY_BREAKDOWN}
          total={DOCUMENT_STATS.totalDocuments}
          onViewAllCategories={() => {}}
        />
        <ComplianceAlertsCard alerts={COMPLIANCE_ALERTS} onSelectAlert={() => {}} />
      </div>

      <DocumentDetailModal
        document={viewingDocument}
        onOpenChange={(open) => {
          if (!open) setViewingDocument(null);
        }}
        onEdit={(document) => {
          setViewingDocument(null);
          openEdit(document);
        }}
      />

      <DocumentUploadModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={formModal?.defaultValues ?? createEmptyDocumentFormValues()}
        editingDocument={formModal?.editingDocument}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={deletingDocument !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingDocument(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingDocument?.name ?? "this document"}?`}
        description="This will permanently remove this document from the registry. This action cannot be undone."
        confirmLabel="Delete Document"
      />
    </div>
  );
}
