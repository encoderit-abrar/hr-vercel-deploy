import type { ReactNode } from "react";

export default function FieldGroupLabel({
  children,
  required,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <span className="font-outfit text-[13px] font-medium text-foreground">
      {children}
      {required && <span className="text-critical"> *</span>}
    </span>
  );
}
