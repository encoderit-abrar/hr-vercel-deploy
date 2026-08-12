"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import CriticalStockAlertsPanel from "./components/CriticalStockAlertsPanel";
import InventoryItemDetailModal from "./components/detail/InventoryItemDetailModal";
import InventoryItemFormModal from "./components/form/InventoryItemFormModal";
import InventoryStatCards from "./components/InventoryStatCards";
import InventoryTable from "./components/InventoryTable";
import RecentStockMovementPanel from "./components/RecentStockMovementPanel";
import ReorderQueuePanel from "./components/ReorderQueuePanel";
import {
  CRITICAL_ALERT_ITEMS,
  INVENTORY_ITEMS,
  INVENTORY_STATS,
  REORDER_QUEUE_ITEMS,
  STOCK_MOVEMENT_EVENTS,
  type InventoryItem,
} from "./data";
import {
  createEmptyInventoryItemFormValues,
  formValuesToInventoryItem,
  inventoryItemToFormValues,
  type InventoryItemFormValues,
} from "./inventoryItemFormSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: InventoryItemFormValues;
  editingItem?: InventoryItem;
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>(INVENTORY_ITEMS);
  const [viewingItem, setViewingItem] = useState<InventoryItem | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);
  const [deletingItem, setDeletingItem] = useState<InventoryItem | null>(null);

  const openCreate = () => {
    setFormModal({ mode: "create", defaultValues: createEmptyInventoryItemFormValues() });
  };

  const openEdit = (item: InventoryItem) => {
    setFormModal({ mode: "edit", defaultValues: inventoryItemToFormValues(item), editingItem: item });
  };

  const handleSave = (values: InventoryItemFormValues, existing?: InventoryItem) => {
    const updated = formValuesToInventoryItem(values, existing);
    setItems((prev) =>
      existing ? prev.map((item) => (item.id === existing.id ? updated : item)) : [updated, ...prev],
    );
  };

  const handleConfirmDelete = () => {
    if (!deletingItem) return;
    setItems((prev) => prev.filter((existing) => existing.id !== deletingItem.id));
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Inventory Management">
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Add Inventory Item
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export Inventory
        </Button>
      </PageHeading>

      <InventoryStatCards stats={INVENTORY_STATS} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <InventoryTable
            data={items}
            onView={setViewingItem}
            onEdit={openEdit}
            onDelete={setDeletingItem}
          />
        </div>

        <div className="flex w-full flex-col gap-4 lg:w-[320px] lg:shrink-0">
          <ReorderQueuePanel items={REORDER_QUEUE_ITEMS} onCreatePurchaseOrder={() => {}} />
          <CriticalStockAlertsPanel items={CRITICAL_ALERT_ITEMS} onReviewAlerts={() => {}} />
          <RecentStockMovementPanel events={STOCK_MOVEMENT_EVENTS} onViewFullLog={() => {}} />
        </div>
      </div>

      <InventoryItemDetailModal
        item={viewingItem}
        onOpenChange={(open) => {
          if (!open) setViewingItem(null);
        }}
        onEdit={(item) => {
          setViewingItem(null);
          openEdit(item);
        }}
      />

      <InventoryItemFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={formModal?.defaultValues ?? createEmptyInventoryItemFormValues()}
        editingItem={formModal?.editingItem}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={deletingItem !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingItem(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingItem?.name ?? "this item"}?`}
        description="This will permanently remove this inventory item and its stock history. This action cannot be undone."
        confirmLabel="Delete Item"
      />
    </div>
  );
}
