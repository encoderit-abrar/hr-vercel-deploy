import { BarChart3 } from "lucide-react";
import type { ReactNode } from "react";

import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { TenantPerformanceRow, TenantPerformanceStatus } from "../data";

export interface TenantPerformanceViewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  row?: TenantPerformanceRow;
}

const STATUS_TAG_VARIANT: Record<TenantPerformanceStatus, "success" | "neutral"> = {
  Active: "success",
  Inactive: "neutral",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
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

export default function TenantPerformanceViewModal({
  open,
  onOpenChange,
  row,
}: TenantPerformanceViewModalProps) {
  if (!row) return null;

  const isGrowthUp = row.growth >= 0;

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md">
      <ModalHeader
        icon={<BarChart3 />}
        title={row.organization}
        badge={
          <Tags variant={STATUS_TAG_VARIANT[row.status]}>{row.status}</Tags>
        }
        description={`Rank #${row.sl} · Top Performing Tenants`}
      />

      <ModalBody className="flex-col gap-4">
        <ModalSection title="Performance Summary">
          <ViewField label="Organization" value={row.organization} />
          <ViewField label="Active Users" value={row.activeUsers.toLocaleString()} />
          <ViewField
            label="Monthly Revenue"
            value={currencyFormatter.format(row.monthlyRevenue)}
          />
          <ViewField
            label="Growth"
            value={
              <span
                className={isGrowthUp ? "text-success-strong" : "text-critical"}
              >
                {isGrowthUp ? "+" : "-"}
                {Math.abs(row.growth).toFixed(1)}%
              </span>
            }
          />
          <ViewField
            label="Status"
            value={
              <Tags variant={STATUS_TAG_VARIANT[row.status]}>
                {row.status}
              </Tags>
            }
          />
        </ModalSection>
      </ModalBody>

      <ModalFooter
        right={
          <Button
            type="button"
            variant="admin-outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        }
      />
    </Modal>
  );
}
