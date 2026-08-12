export type UserAccessStatus = "Active" | "Pending" | "Inactive";

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  activeUsersPercent: string;
  pendingInvitations: number;
  twoFactorEnabledCount: number;
  twoFactorEnabledPercent: string;
}

export const USER_STATS: UserStats = {
  totalUsers: 24,
  activeUsers: 19,
  activeUsersPercent: "79% of total users",
  pendingInvitations: 5,
  twoFactorEnabledCount: 16,
  twoFactorEnabledPercent: "67% of active users",
};

export interface UserDirectoryRow {
  id: string;
  userCode: string;
  name: string;
  initials: string;
  avatarColor: string;
  email: string;
  phone: string;
  role: string;
  residenceAccess: string[];
  webAccess: boolean;
  mobileAccess: boolean;
  twoFactorEnabled: boolean;
  lastLogin: string | null;
  status: UserAccessStatus;
}

const USERS: UserDirectoryRow[] = [
  {
    id: "usr-3301",
    userCode: "U-3301",
    name: "Sarah Johnson",
    initials: "SJ",
    avatarColor: "#2A5DA6",
    email: "sarah.johnson@sunrisegh.com",
    phone: "(555) 123-4567",
    role: "Manager",
    residenceAccess: ["Sunrise House", "Lakeside Home"],
    webAccess: true,
    mobileAccess: true,
    twoFactorEnabled: true,
    lastLogin: "May 18, 2025 · 8:42 AM",
    status: "Active",
  },
  {
    id: "usr-3302",
    userCode: "U-3302",
    name: "Michael Chen",
    initials: "MC",
    avatarColor: "#5C6B80",
    email: "michael.chen@sunrisegh.com",
    phone: "(555) 234-5678",
    role: "HR / Training Admin",
    residenceAccess: ["Sunrise House"],
    webAccess: true,
    mobileAccess: true,
    twoFactorEnabled: true,
    lastLogin: "May 18, 2025 · 7:15 AM",
    status: "Active",
  },
  {
    id: "usr-3303",
    userCode: "U-3303",
    name: "Emily Davis",
    initials: "ED",
    avatarColor: "#61758D",
    email: "emily.davis@sunrisegh.com",
    phone: "(555) 345-6789",
    role: "Compliance Officer",
    residenceAccess: ["Sunrise House", "Lakeside Home"],
    webAccess: true,
    mobileAccess: false,
    twoFactorEnabled: true,
    lastLogin: "May 17, 2025 · 3:23 PM",
    status: "Active",
  },
  {
    id: "usr-3304",
    userCode: "U-3304",
    name: "James Wilson",
    initials: "JW",
    avatarColor: "#B4805A",
    email: "james.wilson@sunrisegh.com",
    phone: "(555) 456-7890",
    role: "Finance / Payroll Admin",
    residenceAccess: ["Sunrise House"],
    webAccess: true,
    mobileAccess: false,
    twoFactorEnabled: true,
    lastLogin: "May 17, 2025 · 10:11 AM",
    status: "Active",
  },
  {
    id: "usr-3305",
    userCode: "U-3305",
    name: "Robert Kim",
    initials: "RK",
    avatarColor: "#0E7C7B",
    email: "robert.kim@sunrisegh.com",
    phone: "(555) 567-8901",
    role: "Staff / Care Worker",
    residenceAccess: ["Lakeside Home"],
    webAccess: true,
    mobileAccess: true,
    twoFactorEnabled: false,
    lastLogin: "May 16, 2025 · 6:42 PM",
    status: "Active",
  },
  {
    id: "usr-3306",
    userCode: "U-3306",
    name: "Priya Sharma",
    initials: "PS",
    avatarColor: "#1E3A5F",
    email: "priya.sharma@sunrisegh.com",
    phone: "(555) 678-9012",
    role: "Tenant Admin",
    residenceAccess: ["Sunrise House", "Lakeside Home"],
    webAccess: true,
    mobileAccess: true,
    twoFactorEnabled: true,
    lastLogin: "May 18, 2025 · 9:05 AM",
    status: "Active",
  },
  {
    id: "usr-3307",
    userCode: "U-3307",
    name: "Daniel Martinez",
    initials: "DM",
    avatarColor: "#7656D6",
    email: "daniel.martinez@sunrisegh.com",
    phone: "(555) 789-0123",
    role: "Staff / Care Worker",
    residenceAccess: ["Lakeside Home"],
    webAccess: false,
    mobileAccess: true,
    twoFactorEnabled: false,
    lastLogin: "May 15, 2025 · 2:31 PM",
    status: "Inactive",
  },
  {
    id: "usr-3308",
    userCode: "U-3308",
    name: "Lisa Thompson",
    initials: "LT",
    avatarColor: "#D9483C",
    email: "lisa.thompson@sunrisegh.com",
    phone: "(555) 890-1234",
    role: "HR / Training Admin",
    residenceAccess: ["Sunrise House"],
    webAccess: true,
    mobileAccess: false,
    twoFactorEnabled: false,
    lastLogin: null,
    status: "Pending",
  },
];

export async function getUsers(): Promise<UserDirectoryRow[]> {
  return USERS;
}
