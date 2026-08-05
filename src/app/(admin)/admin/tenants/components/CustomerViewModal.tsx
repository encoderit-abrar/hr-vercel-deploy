import { Building2, Pencil } from "lucide-react";
import type { ReactNode } from "react";

import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { Customer, CustomerStatus } from "../data";
import { customerToFormValues } from "./customerFormSchema";

export interface CustomerViewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: Customer;
  onEdit: (customer: Customer) => void;
}

const STATUS_TAG_VARIANT: Record<
  CustomerStatus,
  "success" | "neutral" | "danger" | "warning"
> = {
  Active: "success",
  Trial: "neutral",
  Pending: "warning",
  Suspended: "danger",
};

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

export default function CustomerViewModal({
  open,
  onOpenChange,
  customer,
  onEdit,
}: CustomerViewModalProps) {
  if (!customer) return null;

  const details = customerToFormValues(customer);

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg">
      <ModalHeader
        icon={<Building2 />}
        title={customer.name}
        badge={
          <Tags variant={STATUS_TAG_VARIANT[customer.status]}>
            {customer.status}
          </Tags>
        }
        description={`${customer.tenantId} · ${customer.plan} plan`}
      />

      <ModalBody className="flex-col gap-4">
        <ModalSection
          icon={<Building2 className="size-4" />}
          title="Organization Information"
        >
          <ViewField label="Organization Name" value={customer.name} />
          <ViewField label="Tenant ID" value={customer.tenantId} />
          <ViewField label="Plan" value={customer.plan} />
          <ViewField label="Organization Email" value={details.organizationEmail} />
        </ModalSection>

        <ModalSection title="Primary Admin">
          <ViewField label="Admin Name" value={customer.admin} />
          <ViewField label="Admin Email" value={details.adminEmail} />
        </ModalSection>

        <ModalSection title="Subscription & Status">
          <ViewField
            label="Status"
            value={
              <Tags variant={STATUS_TAG_VARIANT[customer.status]}>
                {customer.status}
              </Tags>
            }
          />
          <ViewField label="Users" value={customer.users} />
          <ViewField label="Renewal Date" value={customer.renewalDate} />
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
              onClick={() => {
                onOpenChange(false);
                onEdit(customer);
              }}
            >
              <Pencil className="size-4" />
              Edit Customer
            </Button>
          </>
        }
      />
    </Modal>
  );
}
