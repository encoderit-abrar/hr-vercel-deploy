"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Boxes, Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  ModalBody,
  ModalBodyContent,
  ModalBodyNav,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import ModalStepNav, { type ModalStep } from "@/components/shared/modal/ModalStepNav";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { InventoryItem } from "../../data";
import {
  inventoryItemFormSchema,
  type InventoryItemFormValues,
} from "../../inventoryItemFormSchema";
import FormProgressCard from "./FormProgressCard";
import InventoryItemSummaryCard from "./InventoryItemSummaryCard";
import StepIcon, { type StepIconName } from "./StepIcon";
import InventoryMonitoringStep from "./steps/InventoryMonitoringStep";
import ItemInformationStep from "./steps/ItemInformationStep";
import StockConfigurationStep from "./steps/StockConfigurationStep";
import SupplierDocumentsStep from "./steps/SupplierDocumentsStep";

export interface InventoryItemFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: InventoryItemFormValues;
  editingItem?: InventoryItem;
  onSave: (values: InventoryItemFormValues, existing?: InventoryItem) => void;
}

const STEP_ORDER = [
  "itemInformation",
  "stockConfiguration",
  "inventoryMonitoring",
  "supplierDocuments",
] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof InventoryItemFormValues)[]> = {
  itemInformation: ["name", "category", "itemType"],
  stockConfiguration: ["residence", "initialQuantity", "unit", "minThreshold"],
  inventoryMonitoring: [],
  supplierDocuments: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: StepIconName }[] = [
  {
    id: "itemInformation",
    label: "Item Information",
    description: "Name, category & SKU",
    icon: "itemInformation",
  },
  {
    id: "stockConfiguration",
    label: "Stock Configuration",
    description: "Residence & quantities",
    icon: "stockConfiguration",
  },
  {
    id: "inventoryMonitoring",
    label: "Inventory Monitoring",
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

const STEP_TIPS: Record<StepId, string> = {
  itemInformation: "SKU/Code helps match this item with supplier invoices and barcode scans.",
  stockConfiguration:
    "Minimum Stock Threshold drives the Low Stock Alerts card on the inventory dashboard.",
  inventoryMonitoring: "Expiry tracking feeds the Critical Stock Alerts panel automatically.",
  supplierDocuments: "Attach a receipt so cost-per-unit stays auditable for this batch.",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function InventoryItemFormModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingItem,
  onSave,
}: InventoryItemFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("itemInformation");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    trigger,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<InventoryItemFormValues>({
    resolver: zodResolver(inventoryItemFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("itemInformation");
      reset(defaultValues);
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const isLastStep = activeStep === "supplierDocuments";

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };
  const completedCount = STEP_ORDER.filter(isStepComplete).length;

  const steps: ModalStep[] = STEPS.map((step, index) => {
    const completed = isStepComplete(step.id);
    return {
      ...step,
      completed,
      icon: (
        <StepIcon
          name={step.icon}
          tone={index === activeIndex ? "active" : completed ? "completed" : "default"}
        />
      ),
    };
  });

  const submitItem = (formValues: InventoryItemFormValues) => {
    onSave(formValues, editingItem);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    onSave(getValues(), editingItem);
    onOpenChange(false);
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[activeStep]);
    if (!valid) return;
    if (activeIndex < STEP_ORDER.length - 1) {
      setActiveStep(STEP_ORDER[activeIndex + 1]);
    }
  };

  const props = { control, register, errors, setValue };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitItem)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<Boxes />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "Add New Inventory Item" : "Edit Inventory Item"}
          description="Track stock, expiry, and supplier details for this item."
          badge={
            <Tags variant="info" size="sm" shape="pill">
              #{editingItem ? editingItem.id.slice(-4).toUpperCase() : "NEW"}
            </Tags>
          }
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav
              steps={steps}
              value={activeStep}
              onValueChange={goToStep}
              density="rich"
              iconVariant="raw"
            />
            <FormProgressCard
              stepNumber={activeIndex + 1}
              totalSteps={STEP_ORDER.length}
              tip={STEP_TIPS[activeStep]}
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "itemInformation" && <ItemInformationStep {...props} />}
            {activeStep === "stockConfiguration" && <StockConfigurationStep {...props} />}
            {activeStep === "inventoryMonitoring" && <InventoryMonitoringStep {...props} />}
            {activeStep === "supplierDocuments" && <SupplierDocumentsStep {...props} />}
          </ModalBodyContent>

          <ModalBodySidePanel>
            <InventoryItemSummaryCard values={values} />
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">
              {completedCount} of {STEP_ORDER.length} steps complete
            </span>
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
                className="border-transparent bg-[#F1F4F6] text-[#3A4A62] hover:bg-[#E3E8ED]"
              >
                <Save size={15} />
                Save Draft
              </Button>
              {isLastStep ? (
                <Button type="submit" variant="admin" disabled={isSubmitting}>
                  <ArrowRight size={15} />
                  {mode === "create" ? "Add Item" : "Save Changes"}
                </Button>
              ) : (
                <Button type="button" variant="admin" onClick={handleNext}>
                  <ArrowRight size={15} />
                  Next: {STEPS[activeIndex + 1].label}
                </Button>
              )}
            </>
          }
        />
      </form>
    </Modal>
  );
}
