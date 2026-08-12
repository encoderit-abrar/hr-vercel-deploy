export type InventoryCategory = "PPE" | "Medication" | "Food" | "Hygiene" | "Cleaning";

export type InventoryStockStatus = "In Stock" | "Low Stock" | "Expired";

export type InventoryRemarkType = "General" | "Client Specific";

export interface InventoryItem {
  id: string;
  name: string;
  lotOrBatch: string;
  category: InventoryCategory;
  residence: string;
  quantity: number;
  unit: string;
  threshold: number | null;
  expiryDate: string | null;
  status: InventoryStockStatus;
  remark: string | null;
  remarkType: InventoryRemarkType;
  /** Set when remarkType is "Client Specific" — this item is earmarked for one specific client rather than shared residence stock. */
  assignedClientName?: string;
  /** Full wizard-form snapshot for this item (typed as InventoryItemFormValues in inventoryItemFormSchema.ts) — kept as unknown here to avoid a circular import. */
  details?: unknown;
}

export interface InventoryStats {
  totalItems: number;
  totalItemsTrend: string;
  lowStockAlerts: number;
  expiredItems: number;
  pendingReorders: number;
}

export const INVENTORY_STATS: InventoryStats = {
  totalItems: 1284,
  totalItemsTrend: "+4% vs last mo",
  lowStockAlerts: 24,
  expiredItems: 12,
  pendingReorders: 18,
};

export const INVENTORY_CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "PPE", label: "PPE" },
  { value: "Medication", label: "Medication" },
  { value: "Food", label: "Food" },
  { value: "Hygiene", label: "Hygiene" },
  { value: "Cleaning", label: "Cleaning" },
];

export const INVENTORY_RESIDENCE_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Riverside Home", label: "Riverside Home" },
  { value: "Oakwood Manor", label: "Oakwood Manor" },
  { value: "Cedar Lodge", label: "Cedar Lodge" },
  { value: "Maple View", label: "Maple View" },
  { value: "Central Supply", label: "Central Supply" },
];

export const INVENTORY_STOCK_STATUS_OPTIONS = [
  { value: "all", label: "All Stock" },
  { value: "In Stock", label: "In Stock" },
  { value: "Low Stock", label: "Low Stock" },
  { value: "Expired", label: "Expired" },
];

export const INVENTORY_ITEM_TYPE_OPTIONS = [
  { value: "Consumable", label: "Consumable" },
  { value: "Non-Consumable", label: "Non-Consumable" },
  { value: "Equipment", label: "Equipment" },
];

export const INVENTORY_UNIT_OPTIONS = [
  { value: "Units", label: "Units" },
  { value: "Tabs", label: "Tabs" },
  { value: "Gal", label: "Gal" },
  { value: "Liters", label: "Liters" },
  { value: "Boxes", label: "Boxes" },
];

export const INVENTORY_REMARK_TYPE_OPTIONS = [
  { value: "General", label: "General" },
  { value: "Client Specific", label: "Client Specific" },
];

export const INVENTORY_ALERT_OPTIONS = [
  { value: "lowStock", label: "Low stock alert" },
  { value: "expiryReminder", label: "Expiry reminder" },
  { value: "criticalStock", label: "Critical stock alert" },
];

export interface InventoryClientOption {
  id: string;
  name: string;
  residence: string;
}

/** Local to this module, mirroring how other modules (e.g. attendance's STAFF_DIRECTORY) keep their own option lists rather than cross-importing another module's mock data. Swap for a real client-list endpoint later. */
export const INVENTORY_CLIENT_OPTIONS: InventoryClientOption[] = [
  { id: "cli-1", name: "Sarah Chen", residence: "Riverside Home" },
  { id: "cli-2", name: "John Smith", residence: "Oakwood Manor" },
  { id: "cli-3", name: "Arthur Benson", residence: "Cedar Lodge" },
  { id: "cli-4", name: "Eleanor Vance", residence: "Maple View" },
];

export const INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: "inv-1",
    name: "Nitrile Gloves (Large)",
    lotOrBatch: "Lot #2234-A",
    category: "PPE",
    residence: "Central Supply",
    quantity: 450,
    unit: "Units",
    threshold: 100,
    expiryDate: "Oct 12, 2025",
    status: "In Stock",
    remark: "Order Placed",
    remarkType: "General",
  },
  {
    id: "inv-2",
    name: "Lorazepam 1mg",
    lotOrBatch: "Batch #X99-42",
    category: "Medication",
    residence: "Riverside Home",
    quantity: 12,
    unit: "Tabs",
    threshold: 25,
    expiryDate: "Nov 04, 2024",
    status: "Low Stock",
    remark: "Restock Required",
    remarkType: "Client Specific",
    assignedClientName: "Sarah Chen",
  },
  {
    id: "inv-3",
    name: "Whole Milk (Gallon)",
    lotOrBatch: "Inv #9928",
    category: "Food",
    residence: "Cedar Lodge",
    quantity: 4,
    unit: "Gal",
    threshold: 2,
    expiryDate: "Mar 15, 2024",
    status: "Expired",
    remark: "Disposal Required",
    remarkType: "General",
  },
  {
    id: "inv-4",
    name: "Hand Sanitizer 500ml",
    lotOrBatch: "Lot #SAN-291",
    category: "Hygiene",
    residence: "Central Supply",
    quantity: 24,
    unit: "Units",
    threshold: null,
    expiryDate: "Dec 30, 2026",
    status: "In Stock",
    remark: "Quality Check",
    remarkType: "General",
  },
  {
    id: "inv-5",
    name: "Bleach Concentrated",
    lotOrBatch: "Inv #CL-001",
    category: "Cleaning",
    residence: "Maple View",
    quantity: 15,
    unit: "Liters",
    threshold: null,
    expiryDate: "Jan 12, 2025",
    status: "In Stock",
    remark: null,
    remarkType: "General",
  },
];

export type ReorderUrgency = "Critical" | "Monitor";

export interface ReorderQueueItem {
  id: string;
  name: string;
  residence: string;
  urgency: ReorderUrgency;
  currentQuantity: number;
  thresholdQuantity: number;
}

export const REORDER_QUEUE_ITEMS: ReorderQueueItem[] = [
  {
    id: "reorder-1",
    name: "Lorazepam 1mg",
    residence: "Riverside Home",
    urgency: "Critical",
    currentQuantity: 12,
    thresholdQuantity: 25,
  },
  {
    id: "reorder-2",
    name: "Nitrile Gloves (Large)",
    residence: "Oakwood Manor",
    urgency: "Monitor",
    currentQuantity: 120,
    thresholdQuantity: 100,
  },
];

export type CriticalAlertType = "Expired" | "Low";

export interface CriticalAlertItem {
  id: string;
  name: string;
  type: CriticalAlertType;
  description: string;
}

export const CRITICAL_ALERT_ITEMS: CriticalAlertItem[] = [
  {
    id: "alert-1",
    name: "Whole Milk (Gallon)",
    type: "Expired",
    description: "Expired at Cedar Lodge — disposal required",
  },
  {
    id: "alert-2",
    name: "Lorazepam 1mg",
    type: "Low",
    description: "Below threshold at Riverside Home (12 / 25)",
  },
];

export type StockMovementTone = "primary" | "warning" | "critical" | "secondary";

export interface StockMovementEvent {
  id: string;
  description: string;
  itemName: string;
  timestamp: string;
  tone: StockMovementTone;
}

export const STOCK_MOVEMENT_EVENTS: StockMovementEvent[] = [
  {
    id: "move-1",
    itemName: "Nitrile Gloves",
    description: "inventory updated (+200 Units) at Oakwood Manor",
    timestamp: "Today, 09:20 AM",
    tone: "primary",
  },
  {
    id: "move-2",
    itemName: "Lorazepam 1mg",
    description: "flagged as low stock at Riverside Home",
    timestamp: "Today, 08:45 AM",
    tone: "warning",
  },
  {
    id: "move-3",
    itemName: "Whole Milk (Gallon)",
    description: "marked as expired at Cedar Lodge",
    timestamp: "Yesterday, 04:12 PM",
    tone: "critical",
  },
  {
    id: "move-4",
    itemName: "Pending reorder batch",
    description: "sent for approval at Central Supply",
    timestamp: "Yesterday, 02:30 PM",
    tone: "secondary",
  },
];
