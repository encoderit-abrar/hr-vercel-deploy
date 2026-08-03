import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface PasswordRequirement {
  id: string;
  label: string;
  test: (password: string) => boolean;
}

export const DEFAULT_PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  {
    id: "length",
    label: "Minimum 8 characters",
    test: (password) => password.length >= 8,
  },
  {
    id: "uppercase",
    label: "One uppercase letter",
    test: (password) => /[A-Z]/.test(password),
  },
  {
    id: "number",
    label: "One number",
    test: (password) => /[0-9]/.test(password),
  },
  {
    id: "special",
    label: "One special character",
    test: (password) => /[^A-Za-z0-9]/.test(password),
  },
];

const STRENGTH_LABELS = ["Enter a password", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = [
  "bg-border",
  "bg-critical",
  "bg-warning",
  "bg-secondary-light",
  "bg-success",
];

export interface PasswordStrengthMeterProps {
  password: string;
  requirements?: PasswordRequirement[];
  className?: string;
}

export default function PasswordStrengthMeter({
  password,
  requirements = DEFAULT_PASSWORD_REQUIREMENTS,
  className,
}: PasswordStrengthMeterProps) {
  const metCount = requirements.filter((req) => req.test(password)).length;
  const score = password.length === 0 ? 0 : metCount;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between">
        <span className="font-manrope text-[12.5px] text-muted-foreground">
          Password strength
        </span>
        <span className="font-manrope text-[12.5px] font-semibold text-primary-navy-dark transition-colors duration-300">
          {STRENGTH_LABELS[score]}
        </span>
      </div>

      <div className="flex gap-1.5">
        {requirements.map((_, index) => (
          <span
            key={index}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-300",
              index < score ? STRENGTH_COLORS[score] : "bg-border",
            )}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-1">
        {requirements.map((req) => {
          const met = req.test(password);
          return (
            <div key={req.id} className="flex items-center gap-1.5">
              <span
                className={cn(
                  "flex size-[14px] shrink-0 items-center justify-center rounded-full transition-all duration-200",
                  met ? "scale-100 bg-success text-white" : "scale-90 bg-border text-transparent",
                )}
              >
                <Check size={10} strokeWidth={3} />
              </span>
              <span
                className={cn(
                  "font-manrope text-[12px] transition-colors duration-200",
                  met ? "text-primary-navy-dark" : "text-muted-foreground",
                )}
              >
                {req.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
