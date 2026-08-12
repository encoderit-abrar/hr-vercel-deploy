"use client";

import { Boxes, Pencil } from "lucide-react";
import { useRef, useState } from "react";

import Card from "@/components/shared/Card";
import {
  ModalBody,
  ModalBodyContent,
  ModalBodyNav,
} from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import ModalStepNav, { type ModalStep } from "@/components/shared/modal/ModalStepNav";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { InventoryItem } from "../../data";
import { inventoryItemToFormValues, type InventoryItemFormValues } from "../../inventoryItemFormSchema";
import StepIcon, { type StepIconName } from "../form/StepIcon";

type SectionId = "itemInformation" | "stockConfiguration" | "inventoryMonitoring" | "supplierDocuments";

const SECTIONS: { id: SectionId; label: string; description: string; icon: StepIconName }[] = [
  {
    id: "itemInformation",
    label: "Item Information",
    description: "Name, category & SKU",
    icon: "itemInformation",
  },
  {
    id: "stockConfiguration",
    label: "Stock & Location",
    description: "Residence & quantities",
    icon: "stockConfiguration",
  },
  {
    id: "inventoryMonitoring",
    label: "Tracking & Alerts",
    description: "Expiry & alerts",
    icon: "inventoryMonitoring",
  },
  {
    id: "supplierDocuments",
    label: "Supplier & Documents",
    description: "Supplier & receipts",
    icon: "supplierDocuments",
  },
];

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[11.5px] font-semibold text-muted-foreground uppercase">{label}</span>
      <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">{value || "—"}</span>
    </div>
  );
}

function DetailSection({
  id,
  sectionRef,
  title,
  children,
}: {
  id: SectionId;
  sectionRef: (el: HTMLDivElement | null) => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div ref={sectionRef} id={id}>
      <Card padding="p-5" className="gap-4">
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">{title}</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
      </Card>
    </div>
  );
}

export interface InventoryItemDetailModalProps {
  item: InventoryItem | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (item: InventoryItem) => void;
}

export default function InventoryItemDetailModal({ item, onOpenChange, onEdit }: InventoryItemDetailModalProps) {
  const open = item !== null;
  const [activeSection, setActiveSection] = useState<SectionId>("itemInformation");
  const sectionRefs = useRef<Partial<Record<SectionId, HTMLDivElement | null>>>({});

  const goToSection = (sectionId: string) => {
    setActiveSection(sectionId as SectionId);
    sectionRefs.current[sectionId as SectionId]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!item) return null;

  const values: InventoryItemFormValues = inventoryItemToFormValues(item);

  const steps: ModalStep[] = SECTIONS.map((section) => ({
    ...section,
    completed: true,
    icon: (
      <StepIcon name={section.icon} tone={section.id === activeSection ? "active" : "completed"} />
    ),
  }));

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall>
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<Boxes />}
          iconClassName="bg-secondary text-white"
          title={item.name}
          badge={<Tags variant="info" size="sm" shape="pill">#{item.id.slice(-4).toUpperCase()}</Tags>}
          description={`${item.category} · ${item.residence}`}
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav
              steps={steps}
              value={activeSection}
              onValueChange={goToSection}
              density="rich"
              iconVariant="raw"
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            <div className="flex flex-col gap-4">
              <DetailSection
                id="itemInformation"
                sectionRef={(el) => void (sectionRefs.current.itemInformation = el)}
                title="Item Information"
              >
                <DetailField label="Item Name" value={values.name} />
                <DetailField label="Category" value={values.category} />
                <DetailField label="Item Type" value={values.itemType} />
                <DetailField label="SKU / Code" value={values.sku ?? ""} />
              </DetailSection>

              <DetailSection
                id="stockConfiguration"
                sectionRef={(el) => void (sectionRefs.current.stockConfiguration = el)}
                title="Stock & Location"
              >
                <DetailField label="Residence" value={values.residence} />
                <DetailField
                  label="Initial Quantity"
                  value={values.initialQuantity ? `${values.initialQuantity} ${values.unit}` : ""}
                />
                <DetailField label="Min Threshold" value={values.minThreshold} />
                <DetailField label="Max Capacity" value={values.maxCapacity ?? ""} />
                {values.remarkType === "Client Specific" ? (
                  <DetailField label="Assigned Client" value={values.assignedClientName ?? ""} />
                ) : (
                  <DetailField label="Remarks" value={values.remarkNote ?? ""} />
                )}
              </DetailSection>

              <DetailSection
                id="inventoryMonitoring"
                sectionRef={(el) => void (sectionRefs.current.inventoryMonitoring = el)}
                title="Tracking & Alerts"
              >
                <DetailField label="Expiry Date" value={values.expiryTrackingEnabled ? (values.expiryDate ?? "") : "Not tracked"} />
                <DetailField label="Batch / Lot" value={values.lotOrBatch ?? ""} />
                <DetailField
                  label="Alerts"
                  value={
                    values.alerts.length
                      ? values.alerts
                          .map((alert) =>
                            alert === "lowStock" ? "Low" : alert === "expiryReminder" ? "Expiry" : "Critical",
                          )
                          .join(" · ")
                      : ""
                  }
                />
                <DetailField label="Expiry Tracking" value={values.expiryTrackingEnabled ? "Enabled" : "Disabled"} />
              </DetailSection>

              <DetailSection
                id="supplierDocuments"
                sectionRef={(el) => void (sectionRefs.current.supplierDocuments = el)}
                title="Supplier & Documents"
              >
                <DetailField label="Supplier" value={values.supplierName ?? ""} />
                <DetailField label="Contact" value={values.supplierContact ?? ""} />
                <DetailField label="Cost / Unit" value={values.costPerUnit ?? ""} />
                <DetailField
                  label="Documents"
                  value={values.receiptFiles?.length ? `${values.receiptFiles.length} file attached` : "No files"}
                />
              </DetailSection>
            </div>
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
              <Button type="button" variant="admin" onClick={() => onEdit(item)}>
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
