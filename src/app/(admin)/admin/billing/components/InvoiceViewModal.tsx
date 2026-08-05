import { Receipt } from "lucide-react";
import type { ReactNode } from "react";

import DownloadIcon from "@/components/icons/DownloadIcon";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { Invoice, InvoiceStatus } from "../data";

export interface InvoiceViewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice?: Invoice;
  onDownload: (invoice: Invoice) => void;
}

const STATUS_TAG_VARIANT: Record<
  InvoiceStatus,
  "success" | "neutral" | "danger" | "warning"
> = {
  Paid: "success",
  Pending: "neutral",
  Overdue: "warning",
  Failed: "danger",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function ViewField({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[12.5px] font-medium text-muted-foreground">
        {label}
      </span>
      <span className="font-outfit text-[14px] break-words text-foreground">
        {value || "—"}
      </span>
    </div>
  );
}

export default function InvoiceViewModal({
  open,
  onOpenChange,
  invoice,
  onDownload,
}: InvoiceViewModalProps) {
  if (!invoice) return null;

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md">
      <ModalHeader
        icon={<Receipt />}
        title={invoice.invoiceId}
        badge={
          <Tags variant={STATUS_TAG_VARIANT[invoice.status]}>
            {invoice.status}
          </Tags>
        }
        description={invoice.organization}
      />

      <ModalBody className="flex-col gap-4">
        <ModalSection title="Invoice Details">
          <ViewField label="Organization" value={invoice.organization} />
          <ViewField label="Plan" value={invoice.plan} />
          <ViewField label="Amount" value={currencyFormatter.format(invoice.amount)} />
          <ViewField label="Billing Period" value={invoice.billingPeriod} />
          <ViewField label="Due Date" value={invoice.dueDate} />
          <ViewField
            label="Payment Status"
            value={
              <Tags variant={STATUS_TAG_VARIANT[invoice.status]}>
                {invoice.status}
              </Tags>
            }
          />
        </ModalSection>
      </ModalBody>

      <ModalFooter
        right={
          <>
            <Button
              type="button"
              variant="admin-outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button
              type="button"
              variant="admin"
              onClick={() => onDownload(invoice)}
            >
              <DownloadIcon size={15} />
              Download Invoice
            </Button>
          </>
        }
      />
    </Modal>
  );
}
