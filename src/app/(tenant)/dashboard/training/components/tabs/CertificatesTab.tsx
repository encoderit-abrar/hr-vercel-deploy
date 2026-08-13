import { Award, Download } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TrainingCourse } from "../../data";
import { CERTIFICATE_STATUS_VARIANT } from "../../trainingFormOptions";

export default function CertificatesTab({ course }: { course: TrainingCourse }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-[320px_1fr]">
      <Card padding="p-5" className="items-center gap-3 text-center">
        <h3 className="self-start font-heading text-[15px] font-semibold text-primary-navy-dark">Certificate Template</h3>
        <div className="flex w-full flex-col items-center gap-3 rounded-[12px] border-2 border-dashed border-secondary/40 bg-secondary/5 p-6">
          <Award size={30} className="text-secondary" />
          <p className="font-heading text-[13px] font-bold tracking-wide text-primary-navy-dark uppercase">Certificate of Completion</p>
          <p className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{course.title}</p>
          <p className="font-outfit text-[11.5px] text-muted-foreground">This is to certify that</p>
          <p className="font-outfit text-[13px] font-semibold text-secondary">[ Staff Name ]</p>
          <p className="font-outfit text-[11.5px] text-muted-foreground">has successfully completed the required competency assessment.</p>
          <div className="mt-2 flex w-full justify-between border-t border-c-eee pt-3 text-left">
            <div className="flex flex-col">
              <span className="font-outfit text-[10.5px] text-muted-foreground">Issued</span>
              <span className="font-outfit text-[12px] font-bold text-primary-navy-dark">Jul 2026</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-outfit text-[10.5px] text-muted-foreground">Valid until</span>
              <span className="font-outfit text-[12px] font-bold text-primary-navy-dark">Jul 2027</span>
            </div>
          </div>
        </div>
      </Card>

      <Card padding="p-5" className="gap-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Issued Certificates</h3>
          <Tags variant="info" size="sm">{course.certificates.length} issued</Tags>
        </div>
        <div className="overflow-x-auto rounded-[10px] border border-c-eee">
          <Table>
            <TableHeader>
              <TableRow className="bg-table-header-bg hover:bg-table-header-bg">
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Staff</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Issue Date</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Expiry</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Status</TableHead>
                <TableHead className="h-11 px-5 font-semibold text-table-header-foreground">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {course.certificates.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-28 text-center text-sm text-muted-foreground">
                    No certificates issued yet.
                  </TableCell>
                </TableRow>
              ) : (
                course.certificates.map((cert) => (
                  <TableRow key={cert.id}>
                    <TableCell className="px-5 py-[14px]">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                          {cert.initials}
                        </span>
                        <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{cert.staffName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-5 py-[14px]">{cert.issueDate}</TableCell>
                    <TableCell className="px-5 py-[14px]">{cert.expiryDate}</TableCell>
                    <TableCell className="px-5 py-[14px]">
                      <Tags variant={CERTIFICATE_STATUS_VARIANT[cert.status]}>{cert.status}</Tags>
                    </TableCell>
                    <TableCell className="px-5 py-[14px]">
                      <button type="button" className="flex items-center gap-1.5 font-outfit text-[12.5px] font-semibold text-secondary hover:underline">
                        <Download size={13} />
                        Download
                      </button>
                    </TableCell>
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
