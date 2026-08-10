"use client";

import { AlertTriangle, CheckCircle2, MapPin, Plus } from "lucide-react";
import { useState } from "react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import ResidenceDetailModal from "../residences/components/ResidenceDetailModal";
import { DASHBOARD_STATS, RESIDENCE_STATUS } from "../data";

export default function ResidenceStatusCard() {
  const [viewingId, setViewingId] = useState<string | null>(null);

  const totalResidences =
    DASHBOARD_STATS.find((stat) => stat.id === "residences")?.value ??
    RESIDENCE_STATUS.length;

  return (
    <Card padding="p-4" className="w-full shrink-0 gap-3.5 lg:w-[340px]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
          Residence Status
        </h3>
        <span className="text-[12.5px] text-muted-foreground">
          Total {totalResidences}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {RESIDENCE_STATUS.map((residence) => (
          <div
            key={residence.id}
            className="flex flex-col gap-3.5 rounded-[12px] border border-border p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">
                  {residence.name}
                </span>
                <span className="flex items-center gap-1 text-[12px] text-muted-foreground">
                  <MapPin size={11} className="shrink-0" />
                  {residence.address}
                </span>
              </div>
              {residence.alertCount ? (
                <Tags
                  variant="danger"
                  shape="rounded"
                  size="sm"
                  icon={<AlertTriangle size={11} />}
                  className="shrink-0"
                >
                  {residence.alertCount} ALERT{residence.alertCount > 1 ? "S" : ""}
                </Tags>
              ) : (
                <Tags
                  variant="success"
                  shape="rounded"
                  size="sm"
                  icon={<CheckCircle2 size={11} />}
                  className="shrink-0"
                >
                  NORMAL
                </Tags>
              )}
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-baseline gap-1.5">
                <span className="font-outfit text-[15px] font-bold text-primary-navy-dark">
                  {residence.clients.used}/{residence.clients.total}
                </span>
                <Tags variant={residence.clients.statusVariant} size="sm">
                  {residence.clients.statusLabel}
                </Tags>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-outfit text-[15px] font-bold text-primary-navy-dark">
                  {residence.staff.used}
                </span>
                <Tags variant={residence.staff.statusVariant} size="sm">
                  {residence.staff.statusLabel}
                </Tags>
              </div>
            </div>

            <Button
              type="button"
              variant="admin-outline"
              className="h-[38px] w-full bg-[#F7F9FB] text-[13px] dark:bg-input/30"
              onClick={() => setViewingId(residence.id)}
            >
              View Details
            </Button>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="flex h-[46px] w-full items-center justify-center gap-2 rounded-[12px] border border-dashed border-secondary/40 text-[13px] font-semibold text-secondary transition-colors hover:bg-secondary/5"
      >
        <Plus size={16} />
        Add New Residence
      </button>

      <ResidenceDetailModal
        residenceId={viewingId}
        onOpenChange={(open) => {
          if (!open) setViewingId(null);
        }}
      />
    </Card>
  );
}
