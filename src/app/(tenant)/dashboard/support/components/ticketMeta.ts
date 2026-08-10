import type { TicketPriority, TicketStatus } from "../data";

export type PillMeta = { bg: string; text: string; darkBg: string; darkText: string };

export const STATUS_META: Record<TicketStatus, PillMeta> = {
  Open: { bg: "#EEF3FA", text: "#3A6488", darkBg: "#1a2332", darkText: "#8e9eaf" },
  "In Progress": {
    bg: "#E7F4F4",
    text: "#0A5F5E",
    darkBg: "#12302f",
    darkText: "#2dd4bf",
  },
  Waiting: { bg: "#F4F0FB", text: "#7A4BA5", darkBg: "#2a2138", darkText: "#a87bcb" },
  Closed: { bg: "#EEF1F4", text: "#5A6B80", darkBg: "#1a2332", darkText: "#8e9eaf" },
};

export const PRIORITY_META: Record<TicketPriority, PillMeta> = {
  Low: { bg: "#EEF3F8", text: "#61758D", darkBg: "#1a2332", darkText: "#8e9eaf" },
  Medium: { bg: "#FBF3E8", text: "#C98A2B", darkBg: "#3b2d17", darkText: "#f5b054" },
  High: { bg: "#FFF1E6", text: "#B4611D", darkBg: "#3b2413", darkText: "#e8934f" },
  Critical: { bg: "#FBEAEA", text: "#C0392B", darkBg: "#3b1b1b", darkText: "#e85d5d" },
};
