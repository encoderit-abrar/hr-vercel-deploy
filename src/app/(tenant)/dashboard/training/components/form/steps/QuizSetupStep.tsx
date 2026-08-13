"use client";

import { Controller, useWatch } from "react-hook-form";

import FieldShell from "@/components/shared/form/FieldShell";
import NumberStepperField from "@/components/shared/form/NumberStepperField";
import SwitchField from "@/components/shared/form/SwitchField";
import QuizQuestionsField from "../QuizQuestionsField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ContentUploadStep";

export default function QuizSetupStep({ control }: StepProps) {
  const quizEnabled = useWatch({ control, name: "quizEnabled" });

  return (
    <>
      <StepHeading title="Quiz Setup" description="Add a knowledge check staff must pass to complete this training." />

      <Controller
        name="quizEnabled"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Enable Quiz"
            description="Require staff to pass an assessment"
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />

      {quizEnabled && (
        <>
          <Controller name="questions" control={control} render={({ field }) => <QuizQuestionsField value={field.value} onChange={field.onChange} />} />

          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <Controller
              name="passingScore"
              control={control}
              render={({ field }) => (
                <FieldShell label="Passing Score (%)">
                  <NumberStepperField
                    min={0}
                    max={100}
                    suffix="%"
                    value={String(field.value ?? "")}
                    onChange={(v) => field.onChange(v === "" ? 0 : Number(v))}
                  />
                </FieldShell>
              )}
            />
            <Controller
              name="attemptsAllowed"
              control={control}
              render={({ field }) => (
                <FieldShell label="Attempts Allowed">
                  <NumberStepperField
                    min={1}
                    max={10}
                    suffix="attempts"
                    value={String(field.value ?? "")}
                    onChange={(v) => field.onChange(v === "" ? 1 : Number(v))}
                  />
                </FieldShell>
              )}
            />
          </div>
        </>
      )}
    </>
  );
}
