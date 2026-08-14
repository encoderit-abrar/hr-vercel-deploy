"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { SidebarNavItem } from "@/components/shared/Sidebar";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  navItems: SidebarNavItem[];
}

export default function CommandPalette({ open, onOpenChange, navItems }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) setQuery("");
  };

  const go = (href: string) => {
    router.push(href);
    handleOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={handleOpenChange} title="Search" description="Jump to any page">
      <CommandInput placeholder="Search pages..." value={query} onValueChange={setQuery} />
      <CommandList>
        <CommandEmpty>No matching pages found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {navItems.map((item) => (
            <CommandItem key={item.href} value={item.label} onSelect={() => go(item.href)}>
              <item.icon size={15} />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
