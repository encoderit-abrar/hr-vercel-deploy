import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { SIGNUP_STEPS, SignupStepId } from "../signupData";

interface StepIndicatorProps {
  currentStep: SignupStepId;
  className?: string;
  /** "dark" for the brand panel, "light" for the white form-panel card */
  variant?: "dark" | "light";
}

export default function StepIndicator({
  currentStep,
  className,
  variant = "dark",
}: StepIndicatorProps) {
  const currentIndex = SIGNUP_STEPS.findIndex((step) => step.id === currentStep);
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "flex items-start border-t pt-[30px]",
        isDark ? "border-white/[0.14]" : "border-border",
        className,
      )}
    >
      {SIGNUP_STEPS.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isActive = index === currentIndex;
        const isLast = index === SIGNUP_STEPS.length - 1;

        return (
          <div
            key={step.id}
            className={cn("flex items-center", !isLast && "flex-1")}
          >
            <div className="flex shrink-0 flex-col items-center gap-2.5">
              <span
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full border-2 font-manrope text-[13px] font-bold transition-colors duration-300",
                  isDark ? "size-[34px]" : "size-7 sm:size-[34px]",
                  isDark
                    ? cn(
                        isCompleted && "border-transparent bg-white/95 text-primary-navy-dark",
                        isActive && "border-white/55 bg-secondary text-white",
                        !isCompleted && !isActive && "border-transparent bg-white/12 text-white/55",
                      )
                    : cn(
                        isCompleted && "border-transparent bg-secondary text-white",
                        isActive && "border-secondary/40 bg-secondary text-white",
                        !isCompleted && !isActive && "border-transparent bg-[#EEF1F5] text-muted-foreground",
                      ),
                )}
              >
                {isCompleted ? <Check size={16} strokeWidth={3} /> : index + 1}
              </span>
              <span
                className={cn(
                  "font-manrope text-[11.5px] font-bold tracking-[0.087em] uppercase",
                  !isDark && "hidden sm:block",
                  isDark
                    ? cn(
                        (isCompleted || isActive) && "text-white",
                        !isCompleted && !isActive && "text-white/55",
                      )
                    : cn(
                        (isCompleted || isActive) && "text-primary-navy-dark",
                        !isCompleted && !isActive && "text-muted-foreground",
                      ),
                )}
              >
                {step.label}
              </span>
            </div>

            {!isLast && (
              <span
                className={cn(
                  "mx-1.5 h-px flex-1 transition-colors duration-300",
                  isDark ? "mb-5" : "mb-0 sm:mb-5",
                  isDark
                    ? isCompleted
                      ? "bg-white/70"
                      : "bg-white/[0.18]"
                    : isCompleted
                      ? "bg-secondary/60"
                      : "bg-border",
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
