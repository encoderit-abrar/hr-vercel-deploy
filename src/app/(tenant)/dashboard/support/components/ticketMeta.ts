import type { TicketPriority, TicketStatus } from "../data";

export const STATUS_META: Record<TicketStatus, { bg: string; text: string }> = {
  Open: { bg: "#EEF3FA", text: "#3A6488" },
  "In Progress": { bg: "#E7F4F4", text: "#0A5F5E" },
  Waiting: { bg: "#F4F0FB", text: "#7A4BA5" },
  Closed: { bg: "#EEF1F4", text: "#5A6B80" },
};

export const PRIORITY_META: Record<
  TicketPriority,
  { bg: string; text: string }
> = {
  Low: { bg: "#EEF3F8", text: "#61758D" },
  Medium: { bg: "#FBF3E8", text: "#C98A2B" },
  High: { bg: "#FFF1E6", text: "#B4611D" },
  Critical: { bg: "#FBEAEA", text: "#C0392B" },
};
