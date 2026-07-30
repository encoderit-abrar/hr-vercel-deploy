'use client';

import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

type MainProviderProps = {
  children: React.ReactNode;
};

export default function MainProvider({ children }: MainProviderProps) {
  return (
    <TooltipProvider>
      <Toaster />
      {children}
    </TooltipProvider>
  );
}
