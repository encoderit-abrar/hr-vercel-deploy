import type { SelectFieldOption } from "@/components/shared/form/SelectField";
import type { ConversationPriority, ConversationType, LogStatus, LogType } from "./data";

export const CONVERSATION_FILTER_OPTIONS: { value: "all" | ConversationType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Direct", label: "Direct" },
  { value: "Group", label: "Groups" },
  { value: "Family", label: "Family" },
];

export const PRIORITY_VARIANT: Record<ConversationPriority, "success" | "warning" | "danger"> = {
  Low: "success",
  Medium: "warning",
  High: "danger",
};

export const LOG_TYPE_VARIANT: Record<LogType, "info" | "danger" | "cyan" | "purple"> = {
  Message: "info",
  Email: "cyan",
  Alert: "danger",
  Call: "purple",
};

export const LOG_STATUS_VARIANT: Record<LogStatus, "success" | "info" | "warning"> = {
  Read: "success",
  Delivered: "info",
  Pending: "warning",
};

export const RESIDENCE_FILTER_OPTIONS: SelectFieldOption[] = [
  { value: "all", label: "All Residences" },
  { value: "Maple House", label: "Maple House" },
  { value: "Cedar Court", label: "Cedar Court" },
  { value: "Oak Villa", label: "Oak Villa" },
];

export const LOG_TYPE_FILTER_OPTIONS: SelectFieldOption[] = [
  { value: "all", label: "All Types" },
  { value: "Message", label: "Message" },
  { value: "Email", label: "Email" },
  { value: "Alert", label: "Alert" },
  { value: "Call", label: "Call" },
];

export const LOG_STATUS_FILTER_OPTIONS: SelectFieldOption[] = [
  { value: "all", label: "All Statuses" },
  { value: "Read", label: "Read" },
  { value: "Delivered", label: "Delivered" },
  { value: "Pending", label: "Pending" },
];
