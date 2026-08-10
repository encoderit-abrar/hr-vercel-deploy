import { Building2, CheckCircle2, MapPin, Phone, X, Zap } from "lucide-react";

import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import type { TagVariant } from "../../data";
import type { ResidenceDetail, ResidenceStatus } from "../data";

const STATUS_BADGE: Record<
  ResidenceStatus,
  { variant: TagVariant; icon: React.ReactNode }
> = {
  Active: { variant: "success", icon: <CheckCircle2 size={11} /> },
  "Full Capacity": { variant: "warning", icon: <Zap size={11} /> },
  "Under Renovation": { variant: "neutral", icon: <Zap size={11} /> },
};

export default function ResidenceModalHeader({
  detail,
}: {
  detail: ResidenceDetail;
}) {
  const statusBadge = STATUS_BADGE[detail.status];
  const occupancyPercent = (detail.capacityUsed / detail.capacityTotal) * 100;
  const showCapacityBadge =
    detail.status !== "Full Capacity" && occupancyPercent >= 85;

  return (
    <div className="flex shrink-0 flex-col gap-3 border-b-0 px-6 pt-6 pb-4">
      <div className="flex items-start gap-4">
        <span className="flex size-[52px] shrink-0 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#1C2E4A] to-[#24406B] text-white shadow-[0px_6px_16px_0px_rgba(28,46,72,0.28)] [&_svg]:size-5">
          <Building2 />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle className="font-outfit text-[19px] font-bold tracking-[-0.01em] text-primary-navy-dark">
              {detail.name}
            </DialogTitle>
            <Tags
              variant={statusBadge.variant}
              shape="rounded"
              size="sm"
              icon={statusBadge.icon}
            >
              {detail.status}
            </Tags>
            {showCapacityBadge && (
              <Tags
                variant="warning"
                shape="rounded"
                size="sm"
                icon={<Zap size={11} />}
              >
                Near Capacity
              </Tags>
            )}
            <Tags variant="neutral" shape="rounded" size="sm">
              {detail.residenceCode}
            </Tags>
          </div>

          <p className="font-outfit text-[12.5px] text-muted-foreground">
            Manage residence operations, clients, staff, schedules and daily
            activities.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5">
            <span className="flex items-center gap-1.5 font-outfit text-[12px] text-muted-foreground">
              <MapPin size={13} className="shrink-0" />
              {detail.address}
            </span>
            <span className="flex items-center gap-1.5 font-outfit text-[12px] text-muted-foreground">
              <Building2 size={13} className="shrink-0" />
              {detail.type}
            </span>
            <span className="flex items-center gap-1.5 font-outfit text-[12px] text-muted-foreground">
              <Phone size={13} className="shrink-0" />
              {detail.contactNumber}
            </span>
          </div>
        </div>

        <DialogClose
          render={
            <Button
              variant="outline"
              size="icon"
              className="size-9 shrink-0 rounded-[11px]"
            />
          }
        >
          <X className="size-4" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </div>
    </div>
  );
}
