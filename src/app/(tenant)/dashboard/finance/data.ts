export interface PayrollStats {
  totalPayroll: number;
  payPeriodLabel: string;
  staffHours: number;
  staffHoursTrend: string;
  overtimeCost: number;
  overtimeCostTrend: string;
  pendingApprovals: number;
  reimbursements: number;
  costPerClient: number;
  costPerClientNote: string;
  payrollStatus: string;
}

export const PAYROLL_STATS: PayrollStats = {
  totalPayroll: 124980.53,
  payPeriodLabel: "May 12 – Jun 11, 2024",
  staffHours: 2840.5,
  staffHoursTrend: "+5.4%",
  overtimeCost: 8750.37,
  overtimeCostTrend: "+12.2%",
  pendingApprovals: 18,
  reimbursements: 3420.75,
  costPerClient: 1838,
  costPerClientNote: "Payroll ÷ 68 clients",
  payrollStatus: "In Progress",
};

export interface PayrollSummaryRow {
  id: string;
  staffName: string;
  initials: string;
  avatarColor: string;
  role: string;
  residence: string;
  regularHrs: number;
  paymentDuration: string;
  rate: number;
  grossPay: number;
  deductions: number;
  netPay: number;
  flagged: boolean;
}

export const PAYROLL_SUMMARY_ROWS: PayrollSummaryRow[] = [
  {
    id: "pay-1",
    staffName: "Jessica Miller",
    initials: "JM",
    avatarColor: "#2A5DA6",
    role: "RN",
    residence: "Oakwood Manor",
    regularHrs: 80,
    paymentDuration: "2 times per month",
    rate: 22.5,
    grossPay: 1916.25,
    deductions: 287.44,
    netPay: 1628.81,
    flagged: false,
  },
  {
    id: "pay-2",
    staffName: "David Wilson",
    initials: "DW",
    avatarColor: "#3FA66D",
    role: "LPN",
    residence: "Riverside Home",
    regularHrs: 76,
    paymentDuration: "1 time per month",
    rate: 28,
    grossPay: 2128,
    deductions: 319.2,
    netPay: 1808.8,
    flagged: false,
  },
  {
    id: "pay-3",
    staffName: "Sarah Lee",
    initials: "SL",
    avatarColor: "#B4805A",
    role: "RN",
    residence: "Meadow View",
    regularHrs: 80,
    paymentDuration: "3 times per month",
    rate: 35,
    grossPay: 3080,
    deductions: 462,
    netPay: 2618,
    flagged: true,
  },
  {
    id: "pay-4",
    staffName: "Michael Roberts",
    initials: "MR",
    avatarColor: "#E8A33D",
    role: "CNA",
    residence: "Cedar Lodge",
    regularHrs: 72,
    paymentDuration: "2 times per month",
    rate: 21,
    grossPay: 1512,
    deductions: 226.8,
    netPay: 1285.2,
    flagged: false,
  },
  {
    id: "pay-5",
    staffName: "Amanda Harris",
    initials: "AH",
    avatarColor: "#0E7C7B",
    role: "Medication Aide",
    residence: "Maple View",
    regularHrs: 68,
    paymentDuration: "4 times per month",
    rate: 19.5,
    grossPay: 1355.25,
    deductions: 203.29,
    netPay: 1151.96,
    flagged: false,
  },
];

export interface PayrollCostTrendPoint {
  month: string;
  value: number;
}

export const PAYROLL_COST_TREND: PayrollCostTrendPoint[] = [
  { month: "Jan", value: 98.2 },
  { month: "Feb", value: 102.4 },
  { month: "Mar", value: 108.1 },
  { month: "Apr", value: 115.3 },
  { month: "May", value: 119.6 },
  { month: "Jun", value: 124.9 },
];

export interface PayrollRunSummary {
  payPeriod: string;
  processingStarted: string;
  totalStaff: number;
  totalHours: string;
  grossPayroll: string;
  totalDeductions: string;
  netPayroll: string;
}

export const PAYROLL_RUN_SUMMARY: PayrollRunSummary = {
  payPeriod: "May 12 – Jun 11, 2024",
  processingStarted: "Jun 11, 2024 · 9:30 AM",
  totalStaff: 42,
  totalHours: "2,840.50",
  grossPayroll: "$124,980.50",
  totalDeductions: "$18,742.25",
  netPayroll: "$106,238.25",
};

export const PAY_PERIOD_RANGE = {
  start: "2024-05-12",
  end: "2024-06-11",
  payDate: "2024-06-14",
};

export interface ExpenseBreakdownCategory {
  label: string;
  amount: number;
  percent: string;
  color: string;
}

export const EXPENSE_BREAKDOWN: ExpenseBreakdownCategory[] = [
  { label: "Overtime", amount: 8750.0, percent: "46.7%", color: "#E8A33D" },
  { label: "Benefits", amount: 5420.0, percent: "28.9%", color: "#0E7C7B" },
  { label: "Taxes", amount: 3682.25, percent: "19.6%", color: "#7656D6" },
  { label: "Other", amount: 890.0, percent: "4.8%", color: "#5C6B80" },
];

export type ApprovalExceptionTone = "warning" | "critical" | "secondary";

export interface ApprovalException {
  id: string;
  count: number;
  title: string;
  description: string;
  tone: ApprovalExceptionTone;
}

export const APPROVAL_EXCEPTIONS: ApprovalException[] = [
  {
    id: "exc-1",
    count: 18,
    title: "Timesheets pending approval",
    description: "Requires manager review",
    tone: "warning",
  },
  {
    id: "exc-2",
    count: 3,
    title: "Overtime exceptions",
    description: "Exceeding policy threshold",
    tone: "critical",
  },
  {
    id: "exc-3",
    count: 5,
    title: "Missing punch corrections",
    description: "Staff time adjustments needed",
    tone: "secondary",
  },
];

export const NEXT_EXPORT_LABEL = "Jun 14, 2024 · 6:00 AM";
