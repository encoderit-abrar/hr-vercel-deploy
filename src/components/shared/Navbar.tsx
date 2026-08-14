"use client";

import BellIcon from "@/components/icons/BellIcon";
import MoonIcon from "@/components/icons/MoonIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import SidebarToggleIcon from "@/components/icons/SidebarToggleIcon";
import SunIcon from "@/components/icons/SunIcon";
import NotificationsPopover from "@/components/shared/NotificationsPopover";
import { useSidebarCollapse } from "@/components/shared/SidebarCollapseProvider";
import { useTheme } from "@/components/shared/ThemeProvider";
import { useEffect, useRef, useState } from "react";
import { adminNavItems } from "@/app/(admin)/components/adminNavItems";
import { tenantNavItems } from "@/app/(tenant)/components/tenantNavItems";
import CommandPalette from "./navbar/CommandPalette";
import { NAVBAR_NOTIFICATIONS, NAVBAR_SEARCH_PLACEHOLDER, type PortalId } from "./navbar/navbarConfig";
import ProfileMenu from "./navbar/ProfileMenu";

const PORTAL_NAV_ITEMS: Record<PortalId, typeof tenantNavItems> = {
  tenant: tenantNavItems,
  admin: adminNavItems,
};

export default function Navbar({ portal }: { portal: PortalId }) {
  const { toggleCollapsed } = useSidebarCollapse();
  const { theme, toggleTheme } = useTheme();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const notifications = NAVBAR_NOTIFICATIONS[portal];
  const hasUnread = notifications.some((n) => n.unread);

  useEffect(() => {
    if (!notificationsOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notificationsOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="flex items-center justify-between gap-5 lg:rounded-t-[10px] border-b border-border bg-card px-6 py-2.5">
      <div className="flex flex-1 items-center gap-5">
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label="Toggle sidebar"
          className="hidden size-5 shrink-0 cursor-pointer items-center justify-center text-primary-navy-dark transition-colors hover:text-primary lg:flex"
        >
          <SidebarToggleIcon size={20} />
        </button>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="relative w-full text-left lg:max-w-[420px]"
        >
          <SearchIcon
            size={13.5}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-info"
          />
          <span className="block w-full truncate rounded-[6px] border border-border bg-card py-1.5 pl-10 pr-12 text-sm text-[#6B7280] dark:text-[#8896a6]">
            {NAVBAR_SEARCH_PLACEHOLDER[portal]}
          </span>
          <span className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center rounded border border-[#DCDCE0] dark:border-border bg-border px-1.5 py-0.5 font-mono text-[10px] text-info">
            ⌘K
          </span>
        </button>
      </div>

      <div className="fixed right-4 top-4 z-30 flex shrink-0 items-center gap-3 lg:static lg:z-auto lg:gap-[30px]">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className="flex size-[18px] cursor-pointer items-center justify-center text-info transition-colors hover:text-primary"
        >
          {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>

        <div ref={notificationsRef} className="relative">
          <button
            type="button"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            aria-label="Notifications"
            className="relative flex size-[18px] cursor-pointer items-center justify-center text-info transition-colors hover:text-primary"
          >
            <BellIcon size={18} />
            {hasUnread && (
              <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-critical" />
            )}
          </button>

          {notificationsOpen && (
            <NotificationsPopover
              notifications={notifications}
              className="animate-in fade-in slide-in-from-top-2 fixed inset-x-4 top-16 z-50 w-auto duration-150 lg:absolute lg:inset-x-auto lg:right-0 lg:top-[calc(100%+12px)] lg:w-[380px]"
            />
          )}
        </div>

        <ProfileMenu portal={portal} />
      </div>

      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} navItems={PORTAL_NAV_ITEMS[portal]} />
    </header>
  );
}
