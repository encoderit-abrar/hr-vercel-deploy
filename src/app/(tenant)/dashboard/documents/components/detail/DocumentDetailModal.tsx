"use client";

import { FileSpreadsheet, FileText, FileType, Pencil } from "lucide-react";

import Card from "@/components/shared/Card";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { DocumentEntry, DocumentFileType, DocumentOwnerType } from "../../data";

const FILE_ICONS: Record<DocumentFileType, typeof FileText> = {
  pdf: FileText,
  xlsx: FileSpreadsheet,
  docx: FileType,
};

const FILE_ICON_STYLES: Record<DocumentFileType, string> = {
  pdf: "bg-critical text-white",
  xlsx: "bg-success text-white",
  docx: "bg-secondary text-white",
};

const OWNER_TYPE_VARIANT: Record<DocumentOwnerType, "info" | "cyan" | "purple" | "neutral"> = {
  Client: "info",
  Staff: "cyan",
  User: "purple",
  Other: "neutral",
};

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">{label}</span>
      <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{value || "—"}</span>
    </div>
  );
}

export interface DocumentDetailModalProps {
  document: DocumentEntry | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (document: DocumentEntry) => void;
}

export default function DocumentDetailModal({ document, onOpenChange, onEdit }: DocumentDetailModalProps) {
  const open = document !== null;

  if (!document) return null;

  const Icon = FILE_ICONS[document.fileType];

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg">
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<Icon />}
          iconClassName={FILE_ICON_STYLES[document.fileType]}
          title={document.name}
          badge={
            <>
              <Tags variant={OWNER_TYPE_VARIANT[document.ownerType]}>{document.ownerType}</Tags>
              {document.restricted && (
                <Tags variant="danger">Restricted</Tags>
              )}
            </>
          }
          description={`Owned by ${document.ownerName}`}
        />

        <ModalBody>
          <div className="flex flex-col gap-4">
            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Document Details</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Owner" value={`${document.ownerName} · ${document.ownerType}`} />
                <DetailField label="Category" value={document.category} />
                <DetailField label="Visibility" value={document.visibility} />
                <DetailField label="Status" value={document.restricted ? "Restricted" : "Active"} />
              </div>
            </Card>

            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Upload &amp; Expiry</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Uploaded By" value={document.uploadedBy} />
                <DetailField label="Uploaded Date" value={document.uploadedDate} />
                <DetailField label="Expiry Date" value={document.expiryDate ?? "Not tracked"} />
              </div>
            </Card>
          </div>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
              <Button type="button" variant="admin" onClick={() => onEdit(document)}>
                <Pencil size={15} />
                Edit
              </Button>
            </>
          }
        />
      </div>
    </Modal>
  );
}
