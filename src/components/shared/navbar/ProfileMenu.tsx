"use client";

import { LogOut, Settings, UserRound } from "lucide-react";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NAVBAR_SETTINGS_HREF, NAVBAR_USERS, type PortalId } from "./navbarConfig";

export default function ProfileMenu({ portal }: { portal: PortalId }) {
  const user = NAVBAR_USERS[portal];
  const settingsHref = NAVBAR_SETTINGS_HREF[portal];
  const profileHref = portal === "tenant" ? "/dashboard/settings" : "/admin/settings";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Open profile menu"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-[#F4F4F5] transition-colors hover:bg-muted dark:bg-muted"
          />
        }
      >
        <span className="text-xs font-semibold text-secondary">{user.initials}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <div className="flex items-center gap-2.5 px-1.5 py-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-[13px] font-semibold text-secondary">
            {user.initials}
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-[13px] font-semibold text-foreground">{user.name}</span>
            <span className="truncate text-[11.5px] text-muted-foreground">{user.role}</span>
          </span>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem render={<Link href={profileHref} />}>
          <UserRound size={15} />
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href={settingsHref} />}>
          <Settings size={15} />
          Settings
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem render={<Link href="/login" />} variant="destructive">
          <LogOut size={15} />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
