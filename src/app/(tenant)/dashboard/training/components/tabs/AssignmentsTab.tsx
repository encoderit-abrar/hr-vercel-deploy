"use client";

import { useState } from "react";

import Card from "@/components/shared/Card";
import AvatarCell from "@/components/shared/AvatarCell";
import DateField from "@/components/shared/form/DateField";
import SwitchField from "@/components/shared/form/SwitchField";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TrainingCourse } from "../../data";
import { PROGRESS_STATUS_VARIANT } from "../../trainingFormOptions";
import StaffAssignPicker from "../form/StaffAssignPicker";

export default function AssignmentsTab({ course }: { course: TrainingCourse }) {
  const [staffIds, setStaffIds] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [mandatory, setMandatory] = useState(course.mandatory);

  return (
    <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-[340px_1fr]">
      <Card padding="p-5" className="h-fit gap-4">
        <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Assign to Staff</h3>
        <StaffAssignPicker value={staffIds} onChange={setStaffIds} />
        <DateField label="Due date" value={dueDate} onChange={setDueDate} />
        <SwitchField label="Mandatory" checked={mandatory} onCheckedChange={setMandatory} />
        <Button type="button" variant="admin" className="w-full" disabled={staffIds.length === 0}>
          Assign Training
        </Button>
      </Card>

      <Card padding="p-5" className="gap-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Assigned Users</h3>
          <Tags variant="info" size="sm">{course.stats.assigned} users</Tags>
        </div>
        <div className="overflow-x-auto rounded-[10px] border border-c-eee">
          <Table>
            <TableHeader>
              <TableRow className="bg-table-header-bg hover:bg-table-header-bg">
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Staff</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Role</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Residence</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Status</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {course.staffProgress.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-28 text-center text-sm text-muted-foreground">
                    No staff assigned yet.
                  </TableCell>
                </TableRow>
              ) : (
                course.staffProgress.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="px-5 py-[14px]">
                      <AvatarCell initials={row.initials} title={row.staffName} />
                    </TableCell>
                    <TableCell className="px-5 py-[14px]">{row.role}</TableCell>
                    <TableCell className="px-5 py-[14px]">{row.residence}</TableCell>
                    <TableCell className="px-5 py-[14px]">
                      <Tags variant={PROGRESS_STATUS_VARIANT[row.status]}>{row.status}</Tags>
                    </TableCell>
                    <TableCell className="px-5 py-[14px]">{row.dueDate ?? "—"}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
