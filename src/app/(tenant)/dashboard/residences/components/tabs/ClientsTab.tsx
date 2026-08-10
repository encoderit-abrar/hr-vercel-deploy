"use client";

import { ColumnDef } from "@tanstack/react-table";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MoreVertical,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";

import AvatarCell from "@/components/shared/AvatarCell";
import FilterableTable from "@/components/shared/FilterableTable";
import {
  ModalBody,
  ModalBodyContent,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { TagVariant } from "../../../data";
import type {
  CareLevel,
  ClientRow,
  ClientStatus,
  MedicationStatus,
  ResidenceDetail,
} from "../../data";
import { getAvatarTone } from "../avatarTone";
import ModalStatRow from "../ModalStatRow";
import SidebarAlertList from "../SidebarAlertList";

const CARE_LEVEL_DOT: Record<CareLevel, string> = {
  Low: "bg-[#9AA6B4]",
  Medium: "bg-[#E9A23B]",
  High: "bg-critical",
};

const CARE_LEVEL_TEXT: Record<CareLevel, string> = {
  Low: "text-[#9AA6B4]",
  Medium: "text-[#E9A23B]",
  High: "text-critical",
};

const MEDICATION_ICON: Record<MedicationStatus, React.ReactNode> = {
  "On Track": <CheckCircle2 size={13} />,
  "Due Soon": <Clock size={13} />,
  Overdue: <AlertCircle size={13} />,
};

const MEDICATION_TEXT: Record<MedicationStatus, string> = {
  "On Track": "text-success-strong",
  "Due Soon": "text-[#E9A23B]",
  Overdue: "text-critical",
};

const STATUS_VARIANT: Record<ClientStatus, TagVariant> = {
  Active: "success",
  Review: "warning",
  Observation: "info",
};

function CareLevelIndicator({ level }: { level: CareLevel }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-[13px] font-medium",
        CARE_LEVEL_TEXT[level],
      )}
    >
      <span
        className={cn(
          "size-[7px] shrink-0 rounded-full",
          CARE_LEVEL_DOT[level],
        )}
      />
      {level}
    </span>
  );
}

function ClientRowActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Row actions"
          />
        }
      >
        <MoreVertical size={16} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>View Profile</DropdownMenuItem>
        <DropdownMenuItem>Edit Client</DropdownMenuItem>
        <DropdownMenuItem>Log Incident</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function buildColumns(): ColumnDef<ClientRow>[] {
  return [
    {
      accessorKey: "name",
      header: "Client",
      cell: ({ row }) => {
        const tone = getAvatarTone(row.index);
        return (
          <AvatarCell
            initials={row.original.initials}
            title={row.original.name}
            subtitle={`Age ${row.original.age} · ${row.original.clientCode}`}
            avatarBg={tone.bg}
            avatarColor={tone.color}
          />
        );
      },
    },
    {
      accessorKey: "room",
      header: "Room / Bed",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "careLevel",
      header: "Care Level",
      cell: ({ getValue }) => (
        <CareLevelIndicator level={getValue<CareLevel>()} />
      ),
    },
    {
      accessorKey: "assignedStaff",
      header: "Assigned Staff",
      cell: ({ row }) => {
        const tone = getAvatarTone(row.index + 2);
        return (
          <span className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-[9.5px] font-semibold",
                tone.bg,
                tone.color,
              )}
            >
              {row.original.assignedStaffInitials}
            </span>
            <span className="text-foreground">
              {row.original.assignedStaff}
            </span>
          </span>
        );
      },
    },
    {
      accessorKey: "medicationStatus",
      header: "Medication",
      cell: ({ row }) => {
        const status = row.original.medicationStatus;
        return (
          <span
            className={cn(
              "flex items-center gap-1.5 text-[13px] font-medium",
              MEDICATION_TEXT[status],
            )}
          >
            {MEDICATION_ICON[status]}
            {status === "Due Soon" && row.original.medicationTimeLabel
              ? row.original.medicationTimeLabel
              : status}
          </span>
        );
      },
    },
    {
      accessorKey: "lastActivityLabel",
      header: "Last Activity",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<ClientStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      id: "actions",
      header: "Action",
      cell: () => <ClientRowActions />,
      enableHiding: false,
    },
  ];
}

const columns = buildColumns();

export default function ClientsTab({ detail }: { detail: ResidenceDetail }) {
  const [searchInput, setSearchInput] = useState("");
  const [careLevelFilter, setCareLevelFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return detail.clients.filter((client) => {
      const matchesSearch =
        !query ||
        client.name.toLowerCase().includes(query) ||
        client.room.toLowerCase().includes(query);
      const matchesCareLevel =
        careLevelFilter === "all" || client.careLevel === careLevelFilter;
      const matchesStatus =
        statusFilter === "all" || client.status === statusFilter;
      return matchesSearch && matchesCareLevel && matchesStatus;
    });
  }, [detail.clients, debouncedSearch, careLevelFilter, statusFilter]);

  const activeCarePlans = detail.clients.filter((c) => c.carePlanActive).length;
  const pendingReviews = detail.clients.filter((c) => c.careReviewDue).length;
  const criticalAlerts = detail.clients.filter((c) => c.alert).length;

  return (
    <ModalBody unstyled className="min-h-0 flex-1">
      <ModalBodyContent>
        <ModalStatRow
          stats={[
            {
              label: "Total Clients",
              value: detail.clients.length,
              icon: <Users />,
              tone: "blue",
            },
            {
              label: "Active Care Plans",
              value: activeCarePlans,
              icon: <CheckCircle2 />,
              tone: "green",
            },
            {
              label: "Pending Reviews",
              value: pendingReviews,
              icon: <Clock />,
              tone: "amber",
            },
            {
              label: "Critical Alerts",
              value: criticalAlerts,
              icon: <AlertTriangle />,
              tone: "red",
            },
          ]}
        />

        <FilterableTable
          columns={columns}
          data={filteredData}
          headerVariant="tinted"
          cardClassName="rounded-[16px] p-0 border-none bg-transparent shadow-none"
          search={{
            value: searchInput,
            onChange: setSearchInput,
            placeholder: "Search client by name or room…",
          }}
          filters={
            <>
              <Select
                items={{
                  all: "Care Level: All",
                  Low: "Low",
                  Medium: "Medium",
                  High: "High",
                }}
                value={careLevelFilter}
                onValueChange={(value) => setCareLevelFilter(value ?? "all")}
              >
                <SelectTrigger className="h-9 min-w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectItem value="all">Care Level: All</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                </SelectContent>
              </Select>

              <Select
                items={{
                  all: "Status: All",
                  Active: "Active",
                  Review: "Review",
                  Observation: "Observation",
                }}
                value={statusFilter}
                onValueChange={(value) => setStatusFilter(value ?? "all")}
              >
                <SelectTrigger className="h-9 min-w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectItem value="all">Status: All</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Observation">Observation</SelectItem>
                </SelectContent>
              </Select>
            </>
          }
          onClearFilters={() => {
            setCareLevelFilter("all");
            setStatusFilter("all");
          }}
        />
      </ModalBodyContent>

      <ModalBodySidePanel>
        <SidebarAlertList
          title="Client Alerts"
          subtitle={`${criticalAlerts} need attention`}
          items={detail.clientsSidebar.alerts}
        />

        <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4">
          <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
            Care Level Mix
          </span>
          <div className="flex flex-col gap-2.5">
            {detail.clientsSidebar.careLevelMix.map((entry) => (
              <div
                key={entry.level}
                className="flex items-center justify-between text-[12.5px]"
              >
                <CareLevelIndicator level={entry.level} />
                <span className="font-semibold text-primary-navy-dark">
                  {entry.count} clients
                </span>
              </div>
            ))}
          </div>
        </div>

        <Button variant="admin" className="mt-auto w-full">
          Assign / Admit Client
        </Button>
      </ModalBodySidePanel>
    </ModalBody>
  );
}
