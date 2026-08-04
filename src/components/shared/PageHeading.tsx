import { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export default function PageHeading({
  title,
  subtitle,
  children,
}: PageHeadingProps) {
  return (
    <div className="flex w-full items-center justify-between gap-4">
      <div className="flex w-full flex-col gap-1">
        <h1 className="font-heading text-[26px] font-semibold text-primary">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-info">{subtitle}</p>}
      </div>

      {children && (
        <div className="flex shrink-0 items-center justify-end gap-2">
          {children}
        </div>
      )}
    </div>
  );
}
