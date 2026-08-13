"use client";

import { Award } from "lucide-react";
import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";

import AvatarCell from "@/components/shared/AvatarCell";
import FilterableTable from "@/components/shared/FilterableTable";
import SelectField from "@/components/shared/form/SelectField";
import Tags from "@/components/shared/Tags";
import type { TrainingStaffProgress } from "../data";
import {
  PROGRESS_STATUS_VARIANT,
  progressStatusFilterOptions,
  residenceFilterOptions,
  staffFilterOptions,
  CERTIFICATE_FILTER_OPTIONS,
} from "../trainingFormOptions";

export interface StaffProgressTableProps {
  title?: string;
  subtitle?: string;
  data: TrainingStaffProgress[];
  showFilters?: boolean;
}

export default function StaffProgressTable({ title, subtitle, data, showFilters = true }: StaffProgressTableProps) {
  const [staffFilter, setStaffFilter] = useState("all");
  const [residenceFilter, setResidenceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [certificateFilter, setCertificateFilter] = useState("all");

  const filtered = useMemo(() => {
    return data.filter((row) => {
      const matchesStaff = staffFilter === "all" || row.staffName === staffFilter;
      const matchesResidence = residenceFilter === "all" || row.residence === residenceFilter;
      const matchesStatus = statusFilter === "all" || row.status === statusFilter;
      const matchesCertificate =
        certificateFilter === "all" ||
        (certificateFilter === "issued" ? row.certificateIssued : !row.certificateIssued);
      return matchesStaff && matchesResidence && matchesStatus && matchesCertificate;
    });
  }, [data, staffFilter, residenceFilter, statusFilter, certificateFilter]);

  const columns: ColumnDef<TrainingStaffProgress>[] = [
    {
      accessorKey: "staffName",
      header: "Staff",
      cell: ({ row }) => (
        <AvatarCell initials={row.original.initials} title={row.original.staffName} subtitle={row.original.role} />
      ),
    },
    { accessorKey: "residence", header: "Residence" },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <Tags variant={PROGRESS_STATUS_VARIANT[row.original.status]}>{row.original.status}</Tags>,
    },
    {
      accessorKey: "quizScore",
      header: "Quiz Score",
      cell: ({ row }) => (row.original.quizScore !== undefined ? `${row.original.quizScore}%` : "—"),
    },
    {
      accessorKey: "certificateIssued",
      header: "Certificate",
      cell: ({ row }) =>
        row.original.certificateIssued ? (
          <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-success">
            <Award size={13} /> Issued
          </span>
        ) : (
          <span className="text-[12.5px] text-muted-foreground">—</span>
        ),
    },
    {
      accessorKey: "completedDate",
      header: "Completed",
      cell: ({ row }) => row.original.completedDate ?? "—",
    },
  ];

  return (
    <FilterableTable
      title={title}
      subtitle={subtitle}
      columns={columns}
      data={filtered}
      filters={
        showFilters ? (
          <>
            <SelectField
              options={staffFilterOptions(data.map((row) => row.staffName))}
              value={staffFilter}
              onValueChange={(v) => setStaffFilter(v ?? "all")}
              containerClassName="w-[150px]"
              triggerClassName="h-[38px]"
            />
            <SelectField
              options={residenceFilterOptions(data.map((row) => row.residence))}
              value={residenceFilter}
              onValueChange={(v) => setResidenceFilter(v ?? "all")}
              containerClassName="w-[160px]"
              triggerClassName="h-[38px]"
            />
            <SelectField
              options={progressStatusFilterOptions(data.map((row) => row.status))}
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v ?? "all")}
              containerClassName="w-[150px]"
              triggerClassName="h-[38px]"
            />
            <SelectField
              options={CERTIFICATE_FILTER_OPTIONS}
              value={certificateFilter}
              onValueChange={(v) => setCertificateFilter(v ?? "all")}
              containerClassName="w-[160px]"
              triggerClassName="h-[38px]"
            />
          </>
        ) : undefined
      }
      onClearFilters={
        showFilters
          ? () => {
              setStaffFilter("all");
              setResidenceFilter("all");
              setStatusFilter("all");
              setCertificateFilter("all");
            }
          : undefined
      }
      emptyState="No staff progress records found."
    />
  );
}
