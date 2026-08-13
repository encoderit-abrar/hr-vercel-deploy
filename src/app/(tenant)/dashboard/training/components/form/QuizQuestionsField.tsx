"use client";

import { Plus, X } from "lucide-react";

import FieldShell from "@/components/shared/form/FieldShell";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import { QUESTION_TYPE_OPTIONS } from "../../trainingFormOptions";
import type { QuizQuestionDraft } from "../../trainingFormSchema";

export interface QuizQuestionsFieldProps {
  value: QuizQuestionDraft[];
  onChange: (value: QuizQuestionDraft[]) => void;
}

function emptyQuestion(number: number): QuizQuestionDraft {
  return {
    id: `q-${Date.now()}-${number}`,
    question: "",
    type: "Multiple Choice",
    options: ["", ""],
    correctAnswer: "",
  };
}

export default function QuizQuestionsField({ value, onChange }: QuizQuestionsFieldProps) {
  const updateQuestion = (index: number, patch: Partial<QuizQuestionDraft>) => {
    onChange(value.map((q, i) => (i === index ? { ...q, ...patch } : q)));
  };

  const addOption = (index: number) => {
    updateQuestion(index, { options: [...value[index].options, ""] });
  };

  const updateOption = (index: number, optionIndex: number, text: string) => {
    const options = value[index].options.map((option, i) => (i === optionIndex ? text : option));
    updateQuestion(index, { options });
  };

  const removeOption = (index: number, optionIndex: number) => {
    const options = value[index].options.filter((_, i) => i !== optionIndex);
    updateQuestion(index, { options });
  };

  return (
    <div className="flex flex-col gap-4">
      {value.map((question, index) => (
        <div key={question.id} className="flex flex-col gap-3 rounded-[12px] border border-c-eee p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">Question {index + 1}</span>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
              aria-label={`Remove question ${index + 1}`}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-critical-bg hover:text-critical"
            >
              <X size={14} />
            </button>
          </div>

          <TextField
            label="Question"
            placeholder="Enter the question"
            value={question.question}
            onChange={(e) => updateQuestion(index, { question: e.target.value })}
          />

          <SelectField
            label="Question Type"
            options={QUESTION_TYPE_OPTIONS}
            value={question.type}
            onValueChange={(v) =>
              updateQuestion(index, {
                type: v as QuizQuestionDraft["type"],
                options: v === "True / False" ? ["True", "False"] : ["", ""],
                correctAnswer: "",
              })
            }
          />

          <FieldShell label="Answer Options">
            <div className="flex flex-col gap-2">
              {question.options.map((option, optionIndex) => (
                <div key={optionIndex} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={option}
                    disabled={question.type === "True / False"}
                    onChange={(e) => updateOption(index, optionIndex, e.target.value)}
                    placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`}
                    className="h-[38px] flex-1 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring disabled:opacity-60"
                  />
                  {question.type === "Multiple Choice" && question.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index, optionIndex)}
                      aria-label="Remove option"
                      className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-critical"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
              ))}
              {question.type === "Multiple Choice" && (
                <button
                  type="button"
                  onClick={() => addOption(index)}
                  className="flex w-fit items-center gap-1 font-outfit text-[12px] font-semibold text-secondary hover:underline"
                >
                  <Plus size={12} /> Add Option
                </button>
              )}
            </div>
          </FieldShell>

          <SelectField
            label="Correct Answer"
            options={question.options.filter(Boolean).map((option) => ({ value: option, label: option }))}
            value={question.correctAnswer}
            onValueChange={(v) => updateQuestion(index, { correctAnswer: v ?? "" })}
            placeholder="Select correct answer"
          />
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...value, emptyQuestion(value.length + 1)])}
        className="flex w-fit items-center gap-1.5 rounded-[9px] border border-dashed border-secondary/50 px-3.5 py-2 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-secondary/5"
      >
        <Plus size={14} /> Add Question
      </button>
    </div>
  );
}
