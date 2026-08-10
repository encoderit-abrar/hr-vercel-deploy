import { Bed, Building2, MapPin, Pencil, Users } from "lucide-react";
import type { ReactNode } from "react";

import {
  CARE_TEAM_OPTIONS,
  MANAGER_OPTIONS,
  STAFF_OPTIONS,
  type ResidenceFormValues,
} from "../../../formSchema";

function SummaryRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-2.5 last:border-b-0">
      <span className="font-outfit text-[12.5px] text-muted-foreground">{label}</span>
      <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
        {value || "—"}
      </span>
    </div>
  );
}

function SummaryCard({
  icon,
  title,
  onEdit,
  children,
}: {
  icon: ReactNode;
  title: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[14px] border border-[#EAEEF2] bg-card shadow-[0px_1px_3px_0px_rgba(20,40,70,0.04)] dark:border-border">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="flex items-center gap-2 font-outfit text-[13px] font-semibold text-primary-navy-dark">
          <span className="flex size-7 items-center justify-center rounded-[8px] bg-secondary/10 text-secondary">
            {icon}
          </span>
          {title}
        </span>
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1 font-outfit text-[12px] font-semibold text-secondary hover:text-secondary-teal-hover"
        >
          <Pencil size={12} />
          Edit
        </button>
      </div>
      <div className="flex flex-col px-4 py-1">{children}</div>
    </div>
  );
}

export default function ReviewStep({
  values,
  onEditStep,
}: {
  values: ResidenceFormValues;
  onEditStep: (stepId: string) => void;
}) {
  const primaryManagerLabel =
    MANAGER_OPTIONS.find((m) => m.value === values.primaryManager)?.label ?? "—";
  const assignedStaffLabels = values.assignedStaff
    .map((id) => STAFF_OPTIONS.find((s) => s.value === id)?.label)
    .filter(Boolean)
    .join(", ");
  const careTeamLabels = values.careTeam
    .map((id) => CARE_TEAM_OPTIONS.find((c) => c.value === id)?.label)
    .filter(Boolean)
    .join(", ");

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[12px] border border-secondary/20 bg-secondary/5 p-4">
        <span className="font-outfit text-[13.5px] font-semibold text-secondary">
          Review before creating
        </span>
        <p className="mt-1 font-outfit text-[12.5px] text-muted-foreground">
          Confirm the details below. You can edit any section before the residence is
          registered.
        </p>
      </div>

      <SummaryCard
        icon={<Building2 size={14} />}
        title="Residence Information"
        onEdit={() => onEditStep("basic")}
      >
        <SummaryRow label="Residence Name" value={values.name} />
        <SummaryRow label="Type" value={values.type} />
        <SummaryRow label="Status" value={values.lifecycleStatus} />
        <SummaryRow label="Emergency Contact" value={values.emergencyContact} />
        <SummaryRow label="Email" value={values.email} />
      </SummaryCard>

      <SummaryCard
        icon={<MapPin size={14} />}
        title="Address"
        onEdit={() => onEditStep("address")}
      >
        <SummaryRow label="Street Address" value={values.streetAddress} />
        <SummaryRow
          label="City / Region"
          value={[values.city, values.state].filter(Boolean).join(", ")}
        />
        <SummaryRow label="Country" value={values.country} />
        <SummaryRow
          label="Coordinates"
          value={
            values.latitude && values.longitude
              ? `${values.latitude}, ${values.longitude}`
              : ""
          }
        />
        <SummaryRow
          label="Geofence"
          value={`${values.geofenceRadius || "0"} m · GPS tracking ${
            values.enableGpsTracking ? "on" : "off"
          }`}
        />
      </SummaryCard>

      <SummaryCard
        icon={<Bed size={14} />}
        title="Capacity & Operations"
        onEdit={() => onEditStep("capacity")}
      >
        <SummaryRow label="Total Beds" value={values.totalBeds} />
        <SummaryRow label="Available Beds" value={values.availableBeds} />
        <SummaryRow label="Operating Hours" value={values.operatingHours} />
        <SummaryRow label="Service Type" value={values.serviceType} />
      </SummaryCard>

      <SummaryCard
        icon={<Users size={14} />}
        title="Management & Staff"
        onEdit={() => onEditStep("management")}
      >
        <SummaryRow label="Primary Manager" value={primaryManagerLabel} />
        <SummaryRow label="Assigned Staff" value={assignedStaffLabels} />
        <SummaryRow label="Care Team" value={careTeamLabels} />
        <SummaryRow label="Management Phone" value={values.managementPhone} />
      </SummaryCard>
    </div>
  );
}
