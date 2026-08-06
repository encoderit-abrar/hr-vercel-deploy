import { Bell, Receipt, ShieldCheck, SlidersHorizontal } from "lucide-react";

export type SettingsTabId =
  | "general"
  | "notifications"
  | "security"
  | "billing";

export interface SettingsNavItem {
  id: SettingsTabId;
  label: string;
  icon: typeof SlidersHorizontal;
}

export const SETTINGS_NAV_ITEMS: SettingsNavItem[] = [
  { id: "general", label: "General Settings", icon: SlidersHorizontal },
  { id: "notifications", label: "Notifications & Alerts", icon: Bell },
  { id: "security", label: "Security & Access", icon: ShieldCheck },
  { id: "billing", label: "Billing & Invoices", icon: Receipt },
];
