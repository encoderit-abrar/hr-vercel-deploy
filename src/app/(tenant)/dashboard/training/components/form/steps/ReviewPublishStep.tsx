"use client";

import { useWatch } from "react-hook-form";

import Card from "@/components/shared/Card";
import { trainingEstimatedReach } from "../../../trainingFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./AssignmentRulesStep";

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-c-eee py-2 last:border-b-0">
      <span className="font-outfit text-[12px] text-muted-foreground">{label}</span>
      <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{value}</span>
    </div>
  );
}

function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card padding="p-4" className="gap-1">
      <h4 className="mb-1 font-outfit text-[13px] font-bold text-primary-navy-dark">{title}</h4>
      {children}
    </Card>
  );
}

const AFTER_PUBLISH_POINTS = [
  "Assigned staff see the training in the Mobile App",
  "Completion status is tracked in real time",
  "Quiz scores are stored against each staff record",
  "Certificates are generated on successful completion",
  "Compliance alerts fire for overdue or expired training",
];

export default function ReviewPublishStep({ control }: StepProps) {
  const values = useWatch({ control });
  const reach = trainingEstimatedReach({
    assignTo: values.assignTo ?? "All Staff",
    roles: values.roles ?? [],
    residences: values.residences ?? [],
    staffIds: values.staffIds ?? [],
  });

  const videoCount = values.videoFiles?.length ?? 0;
  const documentCount = values.documentFiles?.length ?? 0;
  const orientationCount = values.orientationFiles?.length ?? 0;

  return (
    <>
      <StepHeading title="Review & Publish" description="Confirm every section before publishing this training to staff." />

      <ReviewSection title="Training Information">
        <ReviewRow label="Title" value={values.title || "—"} />
        <ReviewRow label="Category" value={values.category || "—"} />
        <ReviewRow label="Type" value={values.type ?? "—"} />
      </ReviewSection>

      <ReviewSection title="Uploaded Content">
        <ReviewRow label="Video" value={videoCount > 0 ? `${videoCount} file` : "None"} />
        <ReviewRow label="Documents" value={documentCount > 0 ? `${documentCount} files` : "None"} />
        <ReviewRow label="Orientation" value={orientationCount > 0 ? `${orientationCount} files` : "None"} />
      </ReviewSection>

      <ReviewSection title="Quiz Details">
        {values.quizEnabled ? (
          <>
            <ReviewRow label="Questions" value={String(values.questions?.length ?? 0)} />
            <ReviewRow label="Passing Score" value={`${values.passingScore ?? 0}%`} />
            <ReviewRow label="Attempts" value={String(values.attemptsAllowed ?? 0)} />
          </>
        ) : (
          <ReviewRow label="Quiz" value="Disabled" />
        )}
      </ReviewSection>

      <ReviewSection title="Assigned Users">
        <ReviewRow label="Assign To" value={`${values.assignTo ?? "—"} · ${reach} staff`} />
        <ReviewRow label="Mandatory" value={values.mandatory ? "Yes" : "No"} />
        <ReviewRow label="Due Date" value={values.dueDate || "—"} />
      </ReviewSection>

      <ReviewSection title="Expiry Rules">
        <ReviewRow label="Renewal Period" value={values.expiryPeriod ?? "—"} />
        <ReviewRow
          label="Reminders"
          value={(values.reminderSchedule ?? []).length > 0 ? (values.reminderSchedule ?? []).join(" & ") + " days before" : "None"}
        />
      </ReviewSection>

      <Card padding="p-4" tone="success" className="gap-2">
        <h4 className="font-outfit text-[13px] font-bold text-primary-navy-dark">What happens after publishing</h4>
        <ul className="flex flex-col gap-1.5">
          {AFTER_PUBLISH_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2 font-outfit text-[12.5px] text-foreground">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-success" />
              {point}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
