"use client";

import { IconProps } from "@/components/icons/MedicationIcon";
import { useSidebarCollapse } from "@/components/shared/SidebarCollapseProvider";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type SidebarNavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<IconProps>;
};

type SidebarProps = {
  navItems: SidebarNavItem[];
  orgName?: string;
  orgInitials?: string;
};

const ARROW_CURSOR_PATHS =
  '<path stroke="none" d="M0 0h24v24H0z" fill="none"/>' +
  '<path d="M9.586 4l-6.586 6.586a2 2 0 0 0 0 2.828l6.586 6.586a2 2 0 0 0 2.18 .434l.145 -.068a2 2 0 0 0 1.089 -1.78v-2.586h5a1 1 0 0 0 1 -1v-6l-.007 -.117a1 1 0 0 0 -.993 -.883l-5 -.001v-2.585a2 2 0 0 0 -3.414 -1.414z"/>' +
  '<path d="M4.415 12l6.585 -6.586v3.586l.007 .117a1 1 0 0 0 .993 .883l5 -.001v4l-5 .001a1 1 0 0 0 -1 1v3.586l-6.585 -6.586z"/>' +
  '<path d="M21 8a1 1 0 0 1 .993 .883l.007 .117v6a1 1 0 0 1 -1.993 .117l-.007 -.117v-6a1 1 0 0 1 1 -1z"/>';

function buildArrowCursor(rotated: boolean) {
  const content = rotated
    ? `<g transform="rotate(180 12 12)">${ARROW_CURSOR_PATHS}</g>`
    : ARROW_CURSOR_PATHS;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='#1E3A5F'>${content}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 12 12, pointer`;
}

const ARROW_CURSOR_LEFT = buildArrowCursor(false);
const ARROW_CURSOR_RIGHT = buildArrowCursor(true);

export default function Sidebar({
  navItems,
  orgName = "Acme Corp",
  orgInitials = "Ac",
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  const { collapsed, toggleCollapsed } = useSidebarCollapse();

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        className="fixed left-4 top-4 z-30 flex size-10 items-center justify-center rounded-lg border border-border bg-card shadow-sm transition-colors hover:bg-muted lg:hidden"
      >
        <Menu size={20} className="text-primary-navy-dark" />
      </button>

      {mobileOpen && (
        <div
          onClick={closeMobile}
          aria-hidden="true"
          className="animate-in fade-in fixed inset-0 z-40 bg-black/40 duration-200 lg:hidden"
        />
      )}

      <SidebarContent
        navItems={navItems}
        orgName={orgName}
        orgInitials={orgInitials}
        className="hidden lg:flex"
        collapsed={collapsed}
        onToggleCollapse={toggleCollapsed}
      />

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 lg:hidden",
          !mobileOpen && "pointer-events-none",
        )}
      >
        {mobileOpen && (
          <SidebarContent
            navItems={navItems}
            orgName={orgName}
            orgInitials={orgInitials}
            onNavigate={closeMobile}
            className="animate-in slide-in-from-left fade-in flex duration-200 ease-out"
          >
            <button
              type="button"
              onClick={closeMobile}
              aria-label="Close sidebar"
              className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-muted"
            >
              <X size={18} />
            </button>
          </SidebarContent>
        )}
      </div>
    </>
  );
}

function SidebarContent({
  navItems,
  orgName,
  orgInitials,
  className,
  onNavigate,
  collapsed = false,
  onToggleCollapse,
  children,
}: {
  navItems: SidebarNavItem[];
  orgName: string;
  orgInitials: string;
  className?: string;
  onNavigate?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  children?: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "relative h-dvh shrink-0 flex-col border-0 bg-sidebar lg:bg-transparent transition-[width] duration-300 ease-in-out",
        collapsed ? "w-20" : "w-64",
        className,
      )}
    >
      {children}

      <div
        className={cn(
          "flex items-center gap-2 p-6",
          collapsed && "justify-center px-0",
        )}
      >
        <div className="flex size-6 shrink-0 items-center justify-center rounded-[4px] bg-[#18181B]">
          <span className="text-[12px] font-bold leading-none text-white">
            {orgInitials}
          </span>
        </div>
        <span
          className={cn(
            "truncate text-sm font-semibold text-[#09090B] dark:text-foreground transition-all duration-200",
            collapsed && "w-0 opacity-0",
          )}
        >
          {orgName}
        </span>
      </div>

      <nav className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col gap-[15px] px-4 pb-6">
          {navItems.map((item) => {
            const hrefSegments = item.href.split("/").filter(Boolean);
            const isActive =
              pathname === item.href ||
              (hrefSegments.length > 1 && pathname.startsWith(`${item.href}/`));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-outfit font-medium transition-colors",
                  collapsed && "justify-center px-0",
                  isActive
                    ? "bg-menu-active-bg text-primary"
                    : "text-secondary hover:bg-muted/60",
                )}
              >
                <Icon size={16} className="shrink-0" />
                <span
                  className={cn(
                    "truncate transition-all duration-200",
                    collapsed && "w-0 opacity-0",
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="min-h-8 flex-1"
            style={{
              cursor: collapsed ? ARROW_CURSOR_RIGHT : ARROW_CURSOR_LEFT,
            }}
          />
        )}
      </nav>
    </aside>
  );
}
