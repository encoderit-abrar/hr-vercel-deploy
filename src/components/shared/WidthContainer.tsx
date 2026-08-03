import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

type PageContainerProps = {
  className?: string;
};

export default function WidthContainer({
  className,
  children,
}: PropsWithChildren<PageContainerProps>) {
  return (
    <div
      className={cn("w-full px-4 xl:px-0 lg:max-w-[1180px] mx-auto", className)}
    >
      {children}
    </div>
  );
}
