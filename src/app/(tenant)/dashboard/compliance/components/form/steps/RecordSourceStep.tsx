"use client";

import { Plus, X } from "lucide-react";
import { Controller, useWatch } from "react-hook-form";
import { useState } from "react";

import SearchField from "@/components/shared/form/SearchField";
import SelectField from "@/components/shared/form/SelectField";
import { cn } from "@/lib/utils";
import type { LinkedRecordValue } from "../../../complianceFindingSchema";
import { COMPLIANCE_RESIDENCE_OPTIONS, LINKABLE_RECORDS, LINKABLE_RECORD_TYPES } from "../../../complianceFormOptions";
import StepHeading from "../StepHeading";
import type { StepProps } from "./FindingDetailsStep";

const TYPE_FILTER_OPTIONS = [
  { value: "all", label: "All record types" },
  ...LINKABLE_RECORD_TYPES.map((type) => ({ value: type, label: type })),
];

const RESIDENCE_FILTER_OPTIONS = [{ value: "all", label: "All residences" }, ...COMPLIANCE_RESIDENCE_OPTIONS];

export default function RecordSourceStep({ control }: StepProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [residenceFilter, setResidenceFilter] = useState("all");
  const linkedRecords = useWatch({ control, name: "linkedRecords" }) ?? [];

  const linkedCountByType = (type: string) => linkedRecords.filter((record) => record.type === type).length;

  const filteredCandidates = LINKABLE_RECORDS.filter((record) => {
    const matchesSearch = !search.trim() || record.label.toLowerCase().includes(search.trim().toLowerCase());
    const matchesType = typeFilter === "all" || record.type === typeFilter;
    const matchesResidence = residenceFilter === "all" || record.residence === residenceFilter;
    return matchesSearch && matchesType && matchesResidence;
  });

  return (
    <Controller
      name="linkedRecords"
      control={control}
      render={({ field }) => {
        const addRecord = (value: LinkedRecordValue) => {
          if (field.value.some((record) => record.recordId === value.recordId)) return;
          field.onChange([...field.value, value]);
        };
        const removeRecord = (recordId: string) => {
          field.onChange(field.value.filter((record) => record.recordId !== recordId));
        };

        return (
          <>
            <StepHeading title="Record Source" description="Select which record types to link to this finding" />

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {LINKABLE_RECORD_TYPES.map((type) => {
                const count = linkedCountByType(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setTypeFilter(type)}
                    className={cn(
                      "flex flex-col gap-0.5 rounded-[10px] border p-3 text-left transition-colors",
                      typeFilter === type ? "border-secondary bg-secondary/5" : "border-border bg-card hover:bg-muted/40",
                    )}
                  >
                    <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{type}</span>
                    <span className="font-outfit text-[11px] text-muted-foreground">
                      {count > 0 ? `${count} linked` : "Available"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 rounded-[16px] border border-border bg-card p-4">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Search &amp; Filter Records</h3>
                <p className="font-outfit text-[12px] text-muted-foreground">
                  Find and attach records related to this compliance finding
                </p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <SearchField value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search records..." />
                <SelectField
                  options={TYPE_FILTER_OPTIONS}
                  value={typeFilter}
                  onValueChange={(v) => setTypeFilter(v ?? "all")}
                  containerClassName="sm:w-[180px]"
                />
                <SelectField
                  options={RESIDENCE_FILTER_OPTIONS}
                  value={residenceFilter}
                  onValueChange={(v) => setResidenceFilter(v ?? "all")}
                  containerClassName="sm:w-[180px]"
                />
              </div>

              <div className="flex flex-col gap-2">
                {filteredCandidates.map((record) => {
                  const isLinked = field.value.some((linked) => linked.recordId === record.id);
                  return (
                    <div key={record.id} className="flex items-center justify-between gap-3 rounded-[10px] border border-border p-2.5">
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                          {record.label}
                        </span>
                        <span className="font-outfit text-[11px] text-muted-foreground">
                          {record.type} · {record.residence}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={isLinked}
                        onClick={() => addRecord({ recordId: record.id, type: record.type, label: record.label })}
                        className="flex shrink-0 items-center gap-1 rounded-[8px] border border-border px-2.5 py-1.5 font-outfit text-[11.5px] font-semibold text-secondary transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:text-muted-foreground disabled:opacity-60"
                      >
                        <Plus size={12} />
                        {isLinked ? "Added" : "Add"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-[16px] border border-border bg-card p-4">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Linked Records</h3>
                <span className="font-outfit text-[12px] text-muted-foreground">
                  {field.value.length} record{field.value.length === 1 ? "" : "s"} attached
                </span>
              </div>
              {field.value.length === 0 ? (
                <p className="font-outfit text-[12.5px] text-muted-foreground">No records linked yet.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {field.value.map((record) => (
                    <div key={record.recordId} className="flex items-center justify-between gap-3 rounded-[10px] border border-border p-2.5">
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                          {record.label}
                        </span>
                        <span className="font-outfit text-[11px] text-muted-foreground">{record.type}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeRecord(record.recordId)}
                        aria-label={`Remove ${record.label}`}
                        className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-critical-bg hover:text-critical"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        );
      }}
    />
  );
}
