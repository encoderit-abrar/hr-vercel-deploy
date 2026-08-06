import {
  AlertTriangle,
  Bell,
  HelpCircle,
  Mail,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

export type SettingsTabId =
  | "general"
  | "notifications"
  | "email-sms"
  | "social-links"
  | "faq"
  | "privacy-policy"
  | "maintenance";

export interface SettingsNavItem {
  id: SettingsTabId;
  label: string;
  icon: typeof SlidersHorizontal;
}

export const SETTINGS_NAV_ITEMS: SettingsNavItem[] = [
  { id: "general", label: "General Settings", icon: SlidersHorizontal },
  { id: "notifications", label: "Notification Settings", icon: Bell },
  { id: "email-sms", label: "Email/SMS Configuration", icon: Mail },
  { id: "social-links", label: "Social Links", icon: Share2 },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "privacy-policy", label: "Privacy Policy", icon: ShieldCheck },
  { id: "maintenance", label: "Maintenance Mode", icon: AlertTriangle },
];
