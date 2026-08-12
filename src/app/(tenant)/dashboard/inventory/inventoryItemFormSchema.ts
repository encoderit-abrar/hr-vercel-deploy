import { z } from "zod";

import type { InventoryCategory, InventoryItem, InventoryStockStatus } from "./data";

export const inventoryItemFormSchema = z
  .object({
    // Item Information
    name: z.string().min(1, "Item name is required"),
    category: z.string().min(1, "Category is required"),
    itemType: z.string().min(1, "Item type is required"),
    sku: z.string().optional(),
    description: z.string().optional(),

    // Stock Configuration
    residence: z.string().min(1, "Residence is required"),
    initialQuantity: z.string().min(1, "Initial quantity is required"),
    unit: z.string().min(1, "Unit is required"),
    minThreshold: z.string().min(1, "Minimum stock threshold is required"),
    maxCapacity: z.string().optional(),
    remarkType: z.enum(["General", "Client Specific"]),
    remarkNote: z.string().optional(),
    assignedClientId: z.string().optional(),
    assignedClientName: z.string().optional(),

    // Inventory Monitoring
    expiryTrackingEnabled: z.boolean(),
    expiryDate: z.string().optional(),
    lotOrBatch: z.string().optional(),
    manufacturingDate: z.string().optional(),
    alerts: z.array(z.string()),

    // Supplier & Documents
    supplierName: z.string().optional(),
    supplierContact: z.string().optional(),
    costPerUnit: z.string().optional(),
    receiptFiles: z.custom<File[]>().optional(),
    supplierNotes: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.remarkType === "Client Specific" && !values.assignedClientName) {
      ctx.addIssue({
        path: ["assignedClientName"],
        code: z.ZodIssueCode.custom,
        message: "Select a client",
      });
    }
    if (values.expiryTrackingEnabled && !values.expiryDate) {
      ctx.addIssue({
        path: ["expiryDate"],
        code: z.ZodIssueCode.custom,
        message: "Expiry date is required when expiry tracking is enabled",
      });
    }
  });

export type InventoryItemFormValues = z.infer<typeof inventoryItemFormSchema>;

export function createEmptyInventoryItemFormValues(): InventoryItemFormValues {
  return {
    name: "",
    category: "PPE",
    itemType: "Consumable",
    sku: "",
    description: "",

    residence: "",
    initialQuantity: "",
    unit: "Units",
    minThreshold: "",
    maxCapacity: "",
    remarkType: "Client Specific",
    remarkNote: "",
    assignedClientId: "",
    assignedClientName: "",

    expiryTrackingEnabled: true,
    expiryDate: "",
    lotOrBatch: "",
    manufacturingDate: "",
    alerts: ["lowStock", "expiryReminder"],

    supplierName: "",
    supplierContact: "",
    costPerUnit: "",
    receiptFiles: [],
    supplierNotes: "",
  };
}

function statusFromFormValues(values: InventoryItemFormValues): InventoryStockStatus {
  const quantity = Number(values.initialQuantity) || 0;
  const threshold = values.minThreshold ? Number(values.minThreshold) : null;

  if (values.expiryTrackingEnabled && values.expiryDate) {
    const expiry = new Date(values.expiryDate);
    if (!Number.isNaN(expiry.getTime()) && expiry.getTime() < Date.now()) {
      return "Expired";
    }
  }
  if (threshold !== null && quantity <= threshold) return "Low Stock";
  return "In Stock";
}

function formatDisplayDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

export function inventoryItemToFormValues(item: InventoryItem): InventoryItemFormValues {
  if (item.details) return item.details as InventoryItemFormValues;

  return {
    ...createEmptyInventoryItemFormValues(),
    name: item.name,
    category: item.category,
    residence: item.residence,
    initialQuantity: String(item.quantity),
    unit: item.unit,
    minThreshold: item.threshold !== null ? String(item.threshold) : "",
    lotOrBatch: item.lotOrBatch,
    expiryDate: item.expiryDate ?? "",
    expiryTrackingEnabled: item.expiryDate !== null,
    remarkType: item.remarkType,
    remarkNote: item.remarkType === "General" ? (item.remark ?? "") : "",
    assignedClientName: item.remarkType === "Client Specific" ? item.assignedClientName : "",
  };
}

export function formValuesToInventoryItem(
  values: InventoryItemFormValues,
  existing?: InventoryItem,
): InventoryItem {
  return {
    id: existing?.id ?? `inv-${Date.now()}`,
    name: values.name,
    lotOrBatch: values.lotOrBatch || existing?.lotOrBatch || "—",
    category: values.category as InventoryCategory,
    residence: values.residence,
    quantity: Number(values.initialQuantity) || 0,
    unit: values.unit,
    threshold: values.minThreshold ? Number(values.minThreshold) : null,
    expiryDate: values.expiryTrackingEnabled ? formatDisplayDate(values.expiryDate) : null,
    status: statusFromFormValues(values),
    remark: values.remarkType === "General" ? (values.remarkNote || null) : null,
    remarkType: values.remarkType,
    assignedClientName:
      values.remarkType === "Client Specific" ? values.assignedClientName : undefined,
    details: values,
  };
}
