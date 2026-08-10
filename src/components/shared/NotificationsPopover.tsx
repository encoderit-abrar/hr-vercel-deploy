"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

type NotificationItem = {
  id: string;
  initials: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "1",
    initials: "AC",
    title: "New reply on ticket (TKT-2026-22869)",
    description: "Support agent responded to the customer's message.",
    time: "3 months ago",
    unread: true,
  },
  {
    id: "2",
    initials: "TS",
    title: "New tenant signed up (Titan Solutions)",
    description: "A new customer workspace was provisioned.",
    time: "5 months ago",
    unread: true,
  },
  {
    id: "3",
    initials: "BI",
    title: "Invoice #INV-3021 payment failed",
    description: "Billing retry is scheduled for tomorrow.",
    time: "6 months ago",
    unread: false,
  },
  {
    id: "4",
    initials: "SY",
    title: "Scheduled maintenance completed",
    description: "All systems are back to normal operation.",
    time: "8 months ago",
    unread: false,
  },
];

type NotificationsPopoverProps = {
  className?: string;
};

export default function NotificationsPopover({
  className,
}: NotificationsPopoverProps) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [tab, setTab] = useState<"all" | "unread">("all");

  const visible =
    tab === "unread" ? notifications.filter((n) => n.unread) : notifications;

  const markAllAsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <div
      className={cn(
        "flex w-[380px] max-w-[92vw] flex-col gap-5 rounded-[10px] bg-card px-6 py-5 shadow-[0px_10px_30px_0px_rgba(16,42,67,0.12)]",
        className,
      )}
    >
      <div className="flex flex-col gap-[30px]">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-xl font-bold text-primary-navy-dark">
            Notifications
          </h3>
          <button
            type="button"
            onClick={markAllAsRead}
            className="text-xs text-secondary transition-colors hover:text-secondary-teal-hover"
          >
            Mark All as Read
          </button>
        </div>

        <div className="flex items-center gap-2.5 border-b border-c-eee">
          <button
            type="button"
            onClick={() => setTab("all")}
            className={cn(
              "border-b-2 pb-2.5 text-[13px] font-medium transition-colors",
              tab === "all"
                ? "border-primary text-primary"
                : "border-transparent text-secondary hover:text-primary",
            )}
          >
            All Notification
          </button>
          <button
            type="button"
            onClick={() => setTab("unread")}
            className={cn(
              "border-b-2 pb-2.5 text-[13px] font-medium transition-colors",
              tab === "unread"
                ? "border-primary text-primary"
                : "border-transparent text-secondary hover:text-primary",
            )}
          >
            Unread
          </button>
        </div>
      </div>

      <div className="flex max-h-[360px] flex-col gap-5 overflow-y-auto">
        {visible.length === 0 && (
          <p className="py-6 text-center text-sm text-secondary">
            No notifications to show.
          </p>
        )}

        {visible.map((item) => (
          <div key={item.id} className="flex items-center gap-2">
            <div className="flex shrink-0 items-center justify-center rounded-[5px] bg-[#EAF0FE] dark:bg-[#1e2340] p-[5px]">
              <span className="text-xs font-semibold text-[#8E88B1] dark:text-[#a89adb]">
                {item.initials}
              </span>
            </div>

            <div className="flex flex-1 items-center justify-between gap-2">
              <div className="flex flex-1 flex-col">
                <p className="text-[13px] text-foreground">{item.title}</p>
                <p className="text-[11px] text-sidebar-menu">
                  {item.description}
                </p>
              </div>
              <span className="shrink-0 text-[11px] text-info">
                {item.time}
              </span>
            </div>

            {item.unread && (
              <span className="size-2 shrink-0 rounded-full bg-secondary" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
