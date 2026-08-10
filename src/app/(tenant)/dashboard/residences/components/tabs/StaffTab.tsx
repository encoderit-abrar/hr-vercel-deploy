"use client";

import { ColumnDef } from "@tanstack/react-table";
import {
  Calendar,
  CheckCircle2,
  Cloud,
  Moon,
  MoreVertical,
  ShieldCheck,
  Sun,
  User,
  Users,
  UserPlus,
} from "lucide-react";
import { useMemo, useState } from "react";

import AvatarCell from "@/components/shared/AvatarCell";
import FilterableTable from "@/components/shared/FilterableTable";
import {
  ModalBody,
  ModalBodyContent,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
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
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { cn } from "@/lib/utils";
import type { ResidenceDetail, StaffDutyStatus, StaffRow, StaffShift } from "../../data";
import { getAvatarTone } from "../avatarTone";
import ModalStatRow from "../ModalStatRow";

const DUTY_DOT: Record<StaffDutyStatus, string> = {
  "On Duty": "bg-[#2E8C58]",
  "Off Duty": "bg-[#9AA6B4]",
  "On Leave": "bg-[#E9A23B]",
};

const DUTY_TEXT: Record<StaffDutyStatus, string> = {
  "On Duty": "text-success-strong",
  "Off Duty": "text-muted-foreground",
  "On Leave": "text-[#E9A23B]",
};

const DUTY_PRESENCE: Record<StaffDutyStatus, string> = {
  "On Duty": "bg-[#2E8C58]",
  "Off Duty": "bg-[#9AA6B4]",
  "On Leave": "bg-[#E9A23B]",
};

const SHIFT_ICON: Record<StaffShift, React.ReactNode> = {
  Morning: <Sun size={13} />,
  Evening: <Cloud size={13} />,
  Night: <Moon size={13} />,
};

const ROLE_TONE: Record<string, string> = {
  Nurse:
    "bg-[#FBEAEC] text-[#C6485C] dark:bg-[#3b1b1f] dark:text-[#e8798a]",
  Caregiver:
    "bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0]",
  Manager:
    "bg-[#EAF6F0] text-[#2E8C58] dark:bg-[#132e1f] dark:text-[#4fb97d]",
  "Activities Coordinator":
    "bg-[#F1EAFE] text-[#6A4BC7] dark:bg-[#241c3b] dark:text-[#9b85e0]",
};
const ROLE_TONE_FALLBACK =
  "bg-muted text-muted-foreground dark:bg-muted dark:text-muted-foreground";

function StaffRowActions() {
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
        <DropdownMenuItem>Edit Staff</DropdownMenuItem>
        <DropdownMenuItem>Reassign Shift</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function buildColumns(): ColumnDef<StaffRow>[] {
  return [
    {
      accessorKey: "name",
      header: "Staff Name",
      cell: ({ row }) => {
        const tone = getAvatarTone(row.index);
        return (
          <div className="relative inline-flex">
            <AvatarCell
              initials={row.original.initials}
              title={row.original.name}
              subtitle={`${row.original.staffCode} · ${row.original.tenureLabel}`}
              avatarBg={tone.bg}
              avatarColor={tone.color}
            />
            <span
              className={cn(
                "absolute top-6 left-6 size-2.5 rounded-full border-2 border-card",
                DUTY_PRESENCE[row.original.dutyStatus],
              )}
            />
          </div>
        );
      },
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ getValue }) => {
        const role = getValue<string>();
        return (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
              ROLE_TONE[role] ?? ROLE_TONE_FALLBACK,
            )}
          >
            {role}
          </span>
        );
      },
    },
    {
      accessorKey: "shift",
      header: "Shift",
      cell: ({ getValue }) => {
        const shift = getValue<StaffShift>();
        return (
          <span className="flex items-center gap-1.5 text-foreground">
            <span className="text-muted-foreground">{SHIFT_ICON[shift]}</span>
            {shift}
          </span>
        );
      },
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "assignedClients",
      header: "Assigned Clients",
      cell: ({ getValue }) => {
        const count = getValue<number>();
        return (
          <span className="flex items-center gap-1.5 text-foreground">
            <User size={12} className="text-muted-foreground" />
            {count > 0 ? count : "—"}
          </span>
        );
      },
    },
    {
      accessorKey: "dutyStatus",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<StaffDutyStatus>();
        return (
          <span
            className={cn(
              "flex items-center gap-2 text-[13px] font-medium",
              DUTY_TEXT[status],
            )}
          >
            <span className={cn("size-[7px] shrink-0 rounded-full", DUTY_DOT[status])} />
            {status === "On Duty" ? "Available" : status}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Action",
      cell: () => <StaffRowActions />,
      enableHiding: false,
    },
  ];
}

const columns = buildColumns();

export default function StaffTab({ detail }: { detail: ResidenceDetail }) {
  const [searchInput, setSearchInput] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [shiftFilter, setShiftFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const roleOptions = useMemo(
    () => Array.from(new Set(detail.staff.map((s) => s.role))),
    [detail.staff],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return detail.staff.filter((staff) => {
      const matchesSearch =
        !query ||
        staff.name.toLowerCase().includes(query) ||
        staff.role.toLowerCase().includes(query);
      const matchesRole = roleFilter === "all" || staff.role === roleFilter;
      const matchesShift = shiftFilter === "all" || staff.shift === shiftFilter;
      const matchesStatus = statusFilter === "all" || staff.dutyStatus === statusFilter;
      return matchesSearch && matchesRole && matchesShift && matchesStatus;
    });
  }, [detail.staff, debouncedSearch, roleFilter, shiftFilter, statusFilter]);

  const availableToday = detail.staff.filter((s) => s.dutyStatus === "On Duty").length;
  const onLeave = detail.staff.filter((s) => s.dutyStatus === "On Leave").length;
  const isFullyCovered = detail.staffSidebar.coverageStatusLabel === "Fully Covered";

  return (
    <ModalBody unstyled className="min-h-0 flex-1">
      <ModalBodyContent>
        <ModalStatRow
          stats={[
            {
              label: "Total Staff",
              value: detail.staff.length,
              icon: <Users />,
              tone: "blue",
            },
            {
              label: "Available Today",
              value: availableToday,
              icon: <CheckCircle2 />,
              tone: "green",
            },
            {
              label: "On Leave",
              value: onLeave,
              icon: <Calendar />,
              tone: "amber",
            },
            {
              label: "Coverage Status",
              value: detail.staffSidebar.coverageStatusLabel,
              icon: <ShieldCheck />,
              tone: isFullyCovered ? "green" : "amber",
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
            placeholder: "Search staff by name or role…",
          }}
          filters={
            <>
              <Select
                items={{ all: "Role: All", ...Object.fromEntries(roleOptions.map((r) => [r, r])) }}
                value={roleFilter}
                onValueChange={(value) => setRoleFilter(value ?? "all")}
              >
                <SelectTrigger className="h-9 min-w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectItem value="all">Role: All</SelectItem>
                  {roleOptions.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                items={{ all: "Shift: All", Morning: "Morning", Evening: "Evening", Night: "Night" }}
                value={shiftFilter}
                onValueChange={(value) => setShiftFilter(value ?? "all")}
              >
                <SelectTrigger className="h-9 min-w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectItem value="all">Shift: All</SelectItem>
                  <SelectItem value="Morning">Morning</SelectItem>
                  <SelectItem value="Evening">Evening</SelectItem>
                  <SelectItem value="Night">Night</SelectItem>
                </SelectContent>
              </Select>

              <Select
                items={{
                  all: "Status: All",
                  "On Duty": "Available",
                  "Off Duty": "Off Duty",
                  "On Leave": "On Leave",
                }}
                value={statusFilter}
                onValueChange={(value) => setStatusFilter(value ?? "all")}
              >
                <SelectTrigger className="h-9 min-w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectItem value="all">Status: All</SelectItem>
                  <SelectItem value="On Duty">Available</SelectItem>
                  <SelectItem value="Off Duty">Off Duty</SelectItem>
                  <SelectItem value="On Leave">On Leave</SelectItem>
                </SelectContent>
              </Select>
            </>
          }
          onClearFilters={() => {
            setRoleFilter("all");
            setShiftFilter("all");
            setStatusFilter("all");
          }}
        />
      </ModalBodyContent>

      <ModalBodySidePanel>
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0] [&_svg]:size-3.5">
            <Calendar size={14} />
          </span>
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
              Shift Coverage
            </span>
          </div>
          <span className="font-outfit text-[11px] text-muted-foreground">
            Today · {availableToday} on duty
          </span>
        </div>

        <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4">
          <div className="flex flex-col divide-y divide-border">
            {detail.staffSidebar.shiftCoverage.map((shift) => (
              <div
                key={shift.shift}
                className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full",
                    shift.shift === "Morning" &&
                      "bg-[#FBF3E9] text-[#B4791C] dark:bg-[#3b2d17] dark:text-[#f5b054]",
                    shift.shift === "Evening" &&
                      "bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0]",
                    shift.shift === "Night" &&
                      "bg-[#EDEFF3] text-[#3C4657] dark:bg-[#1a2332] dark:text-[#8e9eaf]",
                  )}
                >
                  {SHIFT_ICON[shift.shift]}
                </span>
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                    {shift.shift}
                  </span>
                  <span className="font-outfit text-[11px] text-muted-foreground">
                    {shift.hoursLabel}
                  </span>
                </div>
                <span className="font-outfit text-[15px] font-bold text-primary-navy-dark">
                  {shift.count}
                </span>
              </div>
            ))}
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full",
                isFullyCovered ? "w-full bg-success-strong" : "w-2/3 bg-[#E9A23B]",
              )}
            />
          </div>

          <span
            className={cn(
              "flex items-center gap-1.5 font-outfit text-[11.5px] font-semibold",
              isFullyCovered ? "text-success-strong" : "text-[#E9A23B]",
            )}
          >
            {isFullyCovered && <CheckCircle2 size={13} />}
            {isFullyCovered
              ? "All shifts fully covered"
              : detail.staffSidebar.coverageStatusLabel}
          </span>
        </div>

        <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4">
          <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
            Role Breakdown
          </span>
          <div className="flex flex-col gap-2.5">
            {detail.staffSidebar.roleBreakdown.map((entry) => (
              <div
                key={entry.role}
                className="flex items-center justify-between text-[12.5px]"
              >
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
                    ROLE_TONE[entry.role] ?? ROLE_TONE_FALLBACK,
                  )}
                >
                  {entry.role}
                </span>
                <span className="font-semibold text-primary-navy-dark">
                  {entry.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Button variant="admin" className="mt-auto w-full">
          <UserPlus size={15} />
          Add Staff
        </Button>
      </ModalBodySidePanel>
    </ModalBody>
  );
}
