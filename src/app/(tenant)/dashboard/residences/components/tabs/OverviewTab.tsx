import {
  Bed,
  Building2,
  ClipboardList,
  MapPin,
  Phone,
  Users,
  UserPlus,
} from "lucide-react";

import Card from "@/components/shared/Card";
import {
  ModalBody,
  ModalBodyContent,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { ResidenceDetail } from "../../data";
import SectionHeading from "../SectionHeading";

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[11.5px] font-medium text-muted-foreground">
        {label}
      </span>
      <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
        {value}
      </span>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  caption,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  caption: string;
}) {
  return (
    <Card padding="p-4" className="flex-1 gap-3">
      <div className="flex items-center gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-accent-foreground [&_svg]:size-4">
          {icon}
        </span>
        <span className="font-outfit text-[12px] font-semibold text-muted-foreground uppercase">
          {label}
        </span>
      </div>
      <p className="font-heading text-[22px] font-bold text-primary-navy-dark">
        {value}
      </p>
      <span className="font-outfit text-[11.5px] text-muted-foreground">
        {caption}
      </span>
    </Card>
  );
}

function Section({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <SectionHeading n={n} title={title} />
      <div className="rounded-[14px] border border-border bg-card p-4 sm:p-5">
        {children}
      </div>
    </div>
  );
}

export default function OverviewTab({ detail }: { detail: ResidenceDetail }) {
  const occupancyPercent = Math.round(
    (detail.capacityUsed / detail.capacityTotal) * 100,
  );
  const bedsAvailable = detail.capacityTotal - detail.capacityUsed;
  const staffOnDuty = detail.staff.filter(
    (s) => s.dutyStatus === "On Duty",
  ).length;

  return (
    <ModalBody unstyled className="min-h-0 flex-1">
      <ModalBodyContent>
        <Section n="01" title="Residence Summary">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
            <InfoField label="Residence Type" value={detail.type} />
            <InfoField label="Status" value={detail.status} />
            <InfoField label="Primary Manager" value={detail.primaryManager} />
            <InfoField label="Address" value={detail.address} />
            <InfoField label="Contact Number" value={detail.contactNumber} />
            <InfoField label="Residence ID" value={detail.residenceCode} />
          </div>
        </Section>

        <Section n="02" title="Operational Metrics">
          <div className="flex flex-col gap-3 sm:flex-row">
            <MetricCard
              icon={<Bed />}
              label="Total Capacity"
              value={detail.capacityTotal}
              caption="Licensed beds"
            />
            <MetricCard
              icon={<Users />}
              label="Active Clients"
              value={detail.activeClients}
              caption={`${detail.admittedThisWeek} admitted this week`}
            />
            <MetricCard
              icon={<UserPlus />}
              label="Assigned Staff"
              value={detail.assignedStaff}
              caption={`${staffOnDuty} on duty now`}
            />
          </div>
        </Section>

        <Section n="03" title="Occupancy & Capacity">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">
                {detail.capacityUsed} / {detail.capacityTotal} Beds Occupied
              </span>
              <span className="font-outfit text-[12.5px] text-muted-foreground">
                {bedsAvailable} beds available for new admissions
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${occupancyPercent}%` }}
              />
            </div>
          </div>
        </Section>

        <Section n="04" title="Location Information">
          <div className="flex flex-col gap-3">
            <InfoField label="Address" value={detail.address} />
            <InfoField
              label="GPS Coordinates"
              value={`${detail.gps.lat.toFixed(4)}, ${detail.gps.lng.toFixed(4)}`}
            />
            <InfoField
              label="Geofence Radius"
              value={`${detail.geofenceRadiusMeters} meters`}
            />
            <div className="flex h-[120px] items-center justify-center gap-2 rounded-[12px] border border-border bg-gradient-to-br from-muted to-card text-muted-foreground">
              <MapPin size={16} />
              <span className="font-outfit text-[12.5px]">
                Geofence · {detail.geofenceRadiusMeters}m
              </span>
            </div>
          </div>
        </Section>

        <Section n="05" title="Primary Contact">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-primary text-[14px] font-semibold text-primary-foreground">
                {detail.primaryContact.initials}
              </span>
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                  {detail.primaryContact.name}
                </span>
                <span className="font-outfit text-[12px] text-muted-foreground">
                  {detail.primaryContact.role} ·{" "}
                  {detail.primaryContact.tenureLabel}
                </span>
              </div>
              <Tags variant="info" size="sm" shape="rounded">
                Primary Manager
              </Tags>
            </div>
            <div className="flex flex-wrap gap-4 text-[12.5px] text-foreground">
              <span className="flex items-center gap-1.5">
                <Phone size={13} className="text-muted-foreground" />
                {detail.primaryContact.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <ClipboardList size={13} className="text-muted-foreground" />
                {detail.primaryContact.email}
              </span>
            </div>
          </div>
        </Section>

        <Section n="06" title="Quick Actions">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { title: "Edit Residence", caption: "Update facility details" },
              { title: "Add Client", caption: "Admit a new resident" },
              { title: "Add Staff", caption: "Assign a team member" },
              { title: "View Reports", caption: "Analytics & insights" },
            ].map((action) => (
              <button
                key={action.title}
                type="button"
                className={cn(
                  "flex flex-col gap-0.5 rounded-[12px] border border-border bg-card p-3.5 text-left transition-colors hover:bg-muted",
                )}
              >
                <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                  {action.title}
                </span>
                <span className="font-outfit text-[11.5px] text-muted-foreground">
                  {action.caption}
                </span>
              </button>
            ))}
          </div>
        </Section>
      </ModalBodyContent>

      <ModalBodySidePanel>
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-accent-foreground [&_svg]:size-4">
            <Building2 />
          </span>
          <div className="flex flex-col">
            <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
              Residence Snapshot
            </span>
            <span className="font-outfit text-[11px] text-muted-foreground">
              Live summary
            </span>
          </div>
        </div>

        <Card padding="p-0" className="overflow-hidden" shadow={false}>
          <div className="relative flex flex-col gap-1.5 bg-gradient-to-br from-[#1C2E4A] to-[#24406B] p-4 text-white">
            <span className="font-outfit text-[16px] font-bold">
              {detail.name}
            </span>
            <span className="flex items-center gap-1.5 font-outfit text-[11.5px] text-white/70">
              <MapPin size={11} className="shrink-0" />
              {detail.address}
            </span>
            <span className="absolute top-3.5 right-4 rounded-full bg-white/15 px-2.5 py-1 font-outfit text-[10px] font-bold tracking-wide text-white uppercase">
              {detail.type}
            </span>
          </div>
          <div className="flex flex-col divide-y divide-border p-4">
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Status</span>
              <Tags variant="success" size="sm">
                {detail.status}
              </Tags>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Capacity</span>
              <span className="font-semibold text-primary-navy-dark">
                {detail.capacityUsed} / {detail.capacityTotal}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Clients</span>
              <span className="font-semibold text-primary-navy-dark">
                {detail.activeClients} active
              </span>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Staff</span>
              <span className="font-semibold text-primary-navy-dark">
                {detail.assignedStaff} assigned
              </span>
            </div>
          </div>
        </Card>

        <Card padding="p-4" className="gap-3">
          <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
            Today at a Glance
          </span>
          <div className="flex flex-col divide-y divide-border">
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">On Duty</span>
              <span className="font-semibold text-primary-navy-dark">
                {staffOnDuty} staff
              </span>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Daily Logs</span>
              <span className="font-semibold text-primary-navy-dark">
                {detail.todayGlance.dailyLogsToday} today
              </span>
            </div>
            <div className="flex items-center justify-between py-2 text-[12.5px]">
              <span className="text-muted-foreground">Open Incidents</span>
              <span
                className={cn(
                  "font-semibold",
                  detail.todayGlance.openIncidents > 0
                    ? "text-critical"
                    : "text-primary-navy-dark",
                )}
              >
                {detail.todayGlance.openIncidents}
              </span>
            </div>
          </div>
        </Card>
      </ModalBodySidePanel>
    </ModalBody>
  );
}
