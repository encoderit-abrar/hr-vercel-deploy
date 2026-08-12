import { Boxes, Clock, MapPin, User } from "lucide-react";

import IconBox from "@/components/shared/IconBox";
import Tags from "@/components/shared/Tags";
import type { InventoryItemFormValues } from "../../inventoryItemFormSchema";

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Boxes;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2.5 last:border-b-0">
      <span className="flex items-center gap-1.5 font-outfit text-[12px] text-[#9AA6B4]">
        <Icon size={13} className="shrink-0" />
        {label}
      </span>
      <span className="max-w-[55%] truncate text-right font-outfit text-[13px] font-semibold text-[#1C2E4A]">
        {value || "—"}
      </span>
    </div>
  );
}

export default function InventoryItemSummaryCard({ values }: { values: InventoryItemFormValues }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <IconBox
          bgColor="bg-secondary/10"
          size="size-8 shrink-0 !rounded-[10px]"
          className="pointer-events-none text-secondary"
        >
          <Boxes size={15} />
        </IconBox>
        <div className="flex flex-col">
          <span className="font-outfit text-[14px] font-bold text-primary-navy-dark">
            Item Preview
          </span>
          <span className="font-outfit text-[11.5px] text-[#9AA6B4]">Live preview</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border border-border">
        <div className="flex flex-col gap-0.5 bg-primary-navy-dark p-4">
          <span className="font-outfit text-[14px] font-semibold text-white">
            {values.name || "Item Name"}
          </span>
          <span className="font-outfit text-[12px] text-white/72">
            {values.category} {values.itemType && `· ${values.itemType}`}
          </span>
        </div>

        <div className="flex flex-col gap-0 px-4 py-2">
          <SummaryRow icon={MapPin} label="Residence" value={values.residence} />
          <SummaryRow
            icon={Boxes}
            label="Quantity"
            value={values.initialQuantity ? `${values.initialQuantity} ${values.unit}` : ""}
          />
          <SummaryRow icon={Clock} label="Expiry" value={values.expiryTrackingEnabled ? values.expiryDate ?? "" : "Not tracked"} />
        </div>
      </div>

      {values.remarkType === "Client Specific" ? (
        <div className="flex items-center gap-2.5 rounded-[14px] border border-[#E4D9FA] bg-[#F8F5FE] p-3.5 dark:border-[#3a2f5c] dark:bg-[#1c1730]">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[#F1EAFE] text-[#7656D6] dark:bg-[#241c3b] dark:text-[#9b85e0]">
            <User size={15} />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-outfit text-[12px] font-bold text-[#6A4BC7] dark:text-[#9b85e0]">
              Client Specific
            </span>
            <span className="truncate font-outfit text-[12px] text-muted-foreground">
              {values.assignedClientName || "No client selected yet"}
            </span>
          </div>
        </div>
      ) : (
        <Tags variant="neutral" size="sm" className="w-fit">
          General remark
        </Tags>
      )}
    </div>
  );
}
