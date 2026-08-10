export type ResidenceType =
  | "Assisted Living"
  | "Memory Care"
  | "Independent Living"
  | "Skilled Nursing"
  | "Group Home";

export type ResidenceStatus = "Active" | "Full Capacity" | "Under Renovation";

export interface ResidenceSummary {
  id: string;
  name: string;
  address: string;
  type: ResidenceType;
  capacityUsed: number;
  capacityTotal: number;
  activeClients: number;
  assignedStaff: number;
  primaryManager: string;
  status: ResidenceStatus;
  gpsRadiusMeters: number;
}

export type CareLevel = "Low" | "Medium" | "High";
export type MedicationStatus = "On Track" | "Due Soon" | "Overdue";
export type ClientStatus = "Active" | "Review" | "Observation";

export interface ClientRow {
  id: string;
  initials: string;
  name: string;
  age: number;
  clientCode: string;
  room: string;
  careLevel: CareLevel;
  assignedStaffInitials: string;
  assignedStaff: string;
  medicationStatus: MedicationStatus;
  medicationTimeLabel?: string;
  lastActivityLabel: string;
  status: ClientStatus;
  carePlanActive: boolean;
  careReviewDue?: boolean;
  alert?: { title: string; detail: string; sinceLabel: string };
}

export type StaffShift = "Morning" | "Evening" | "Night";
export type StaffDutyStatus = "On Duty" | "Off Duty" | "On Leave";

export interface StaffRow {
  id: string;
  initials: string;
  name: string;
  staffCode: string;
  tenureLabel: string;
  role: string;
  shift: StaffShift;
  phone: string;
  assignedClients: number;
  dutyStatus: StaffDutyStatus;
}

export type ScheduleEventStatus =
  | "Upcoming"
  | "In Progress"
  | "Due Soon"
  | "Completed";
export type ScheduleEventCategory =
  | "Medication"
  | "Activity"
  | "Visit"
  | "Meal"
  | "Handover";

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  category: ScheduleEventCategory;
  assignee: string;
  detail: string;
  status: ScheduleEventStatus;
}

export interface ScheduleDay {
  dayLabel: string;
  dateLabel: string;
  fullDateLabel: string;
  events: ScheduleEvent[];
}

export interface UpcomingScheduleItem {
  timeLabel: string;
  periodLabel: string;
  title: string;
  initials: string;
  detail: string;
  category: ScheduleEventCategory;
}

export type DailyLogCategory =
  | "Care"
  | "Medication"
  | "Activity"
  | "Meal"
  | "Clinical";
export type DailyLogStatus = "Pending Review" | "Missing" | "Complete";

export interface DailyLogEntry {
  id: string;
  time: string;
  category: DailyLogCategory;
  title: string;
  staffInitials: string;
  staffName: string;
  clientDetail: string;
  notes: string;
  status?: DailyLogStatus;
}

export interface SidebarListItem {
  title: string;
  detail: string;
  sinceLabel: string;
  actionLabel: string;
  tone: "danger" | "warning" | "info";
}

export interface ResidenceDetail extends ResidenceSummary {
  residenceCode: string;
  contactNumber: string;
  admittedThisWeek: number;
  gps: { lat: number; lng: number };
  geofenceRadiusMeters: number;
  primaryContact: {
    name: string;
    initials: string;
    role: string;
    tenureLabel: string;
    phone: string;
    email: string;
  };
  todayGlance: {
    dailyLogsToday: number;
    openIncidents: number;
  };
  lastUpdatedLabel: string;

  clients: ClientRow[];
  clientsSidebar: {
    alerts: SidebarListItem[];
    careLevelMix: { level: CareLevel; count: number }[];
  };

  staff: StaffRow[];
  staffSidebar: {
    coverageStatusLabel: string;
    shiftCoverage: { shift: StaffShift; hoursLabel: string; count: number }[];
    roleBreakdown: { role: string; count: number }[];
  };

  scheduleWeek: ScheduleDay[];
  scheduleStats: {
    todaysEvents: number;
    scheduledActivities: number;
    pendingTasks: number;
    staffCoveragePercent: number;
  };
  scheduleSidebar: {
    upcoming: UpcomingScheduleItem[];
  };

  dailyLogs: DailyLogEntry[];
  dailyLogsStats: {
    todaysLogs: number;
    completed: number;
    pendingReview: number;
    incidents: number;
  };
  dailyLogsSidebar: {
    alerts: SidebarListItem[];
    documentationProgress: {
      completionPercent: number;
      completedCount: number;
      pendingCount: number;
      missingCount: number;
    };
  };
}

const RESIDENCE_DETAILS: ResidenceDetail[] = [
  {
    id: "res-sunrise",
    name: "Sunrise House",
    type: "Assisted Living",
    status: "Active",
    address: "1420 Lakeside Drive, Portland",
    capacityTotal: 48,
    capacityUsed: 42,
    activeClients: 42,
    assignedStaff: 18,
    primaryManager: "Sarah Johnson",
    gpsRadiusMeters: 150,
    residenceCode: "#RES-0312",
    contactNumber: "+1 (555) 214-8890",
    admittedThisWeek: 3,
    gps: { lat: 45.5231, lng: -122.6765 },
    geofenceRadiusMeters: 150,
    primaryContact: {
      name: "Sarah Johnson",
      initials: "SJ",
      role: "Facility Manager",
      tenureLabel: "6 years at Acme Care",
      phone: "+1 (555) 214-8890",
      email: "s.johnson@acmecare.com",
    },
    todayGlance: { dailyLogsToday: 7, openIncidents: 1 },
    lastUpdatedLabel: "Last updated 8 minutes ago",

    clients: [
      {
        id: "cl-1042",
        initials: "ME",
        name: "Margaret Ellis",
        age: 82,
        clientCode: "#CL-1042",
        room: "214 / A",
        careLevel: "High",
        assignedStaffInitials: "SW",
        assignedStaff: "Sarah Williams",
        medicationStatus: "Overdue",
        lastActivityLabel: "12 min ago",
        status: "Review",
        carePlanActive: true,
        careReviewDue: false,
        alert: {
          title: "Medication overdue",
          detail: "Room 214 — 8:00 AM dose not administered",
          sinceLabel: "Overdue 12 min",
        },
      },
      {
        id: "cl-1038",
        initials: "HW",
        name: "Harold Weiss",
        age: 79,
        clientCode: "#CL-1038",
        room: "208 / B",
        careLevel: "Medium",
        assignedStaffInitials: "RP",
        assignedStaff: "Rina Patel",
        medicationStatus: "Due Soon",
        medicationTimeLabel: "Due 2:00 PM",
        lastActivityLabel: "40 min ago",
        status: "Active",
        carePlanActive: true,
      },
      {
        id: "cl-1051",
        initials: "DA",
        name: "Dorothy Adams",
        age: 85,
        clientCode: "#CL-1051",
        room: "301 / A",
        careLevel: "Medium",
        assignedStaffInitials: "TN",
        assignedStaff: "Thanh Nguyen",
        medicationStatus: "On Track",
        lastActivityLabel: "1 hr ago",
        status: "Active",
        carePlanActive: true,
      },
      {
        id: "cl-1029",
        initials: "JC",
        name: "James Carter",
        age: 77,
        clientCode: "#CL-1029",
        room: "112 / C",
        careLevel: "High",
        assignedStaffInitials: "RP",
        assignedStaff: "Rina Patel",
        medicationStatus: "On Track",
        lastActivityLabel: "2 hr ago",
        status: "Observation",
        carePlanActive: true,
        careReviewDue: false,
        alert: {
          title: "Incident follow-up",
          detail: "Room 112 — post-fall observation ongoing",
          sinceLabel: "Since yesterday",
        },
      },
      {
        id: "cl-1015",
        initials: "EF",
        name: "Evelyn Foster",
        age: 88,
        clientCode: "#CL-1015",
        room: "306 / B",
        careLevel: "Low",
        assignedStaffInitials: "ML",
        assignedStaff: "Marcus Lee",
        medicationStatus: "Due Soon",
        medicationTimeLabel: "Due 4:30 PM",
        lastActivityLabel: "3 hr ago",
        status: "Active",
        carePlanActive: true,
        careReviewDue: true,
      },
      {
        id: "cl-1047",
        initials: "RB",
        name: "Robert Blake",
        age: 81,
        clientCode: "#CL-1047",
        room: "210 / A",
        careLevel: "Medium",
        assignedStaffInitials: "DO",
        assignedStaff: "David Okoye",
        medicationStatus: "On Track",
        lastActivityLabel: "5 hr ago",
        status: "Active",
        carePlanActive: false,
      },
    ],
    clientsSidebar: {
      alerts: [
        {
          title: "Medication overdue",
          detail: "Margaret Ellis · Room 214 — 8:00 AM dose not administered",
          sinceLabel: "Overdue 12 min",
          actionLabel: "Resolve",
          tone: "danger",
        },
        {
          title: "Care plan review required",
          detail: "Evelyn Foster · Room 306 — 90-day review due today",
          sinceLabel: "Due today",
          actionLabel: "Review",
          tone: "warning",
        },
        {
          title: "Incident follow-up",
          detail: "James Carter · Room 112 — post-fall observation ongoing",
          sinceLabel: "Since yesterday",
          actionLabel: "Open",
          tone: "info",
        },
      ],
      careLevelMix: [
        { level: "Low", count: 9 },
        { level: "Medium", count: 18 },
        { level: "High", count: 15 },
      ],
    },

    staff: [
      {
        id: "stf-204",
        initials: "RP",
        name: "Rina Patel",
        staffCode: "#STF-204",
        tenureLabel: "5 yrs",
        role: "Caregiver",
        shift: "Morning",
        phone: "(555) 301-2245",
        assignedClients: 8,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-198",
        initials: "ML",
        name: "Marcus Lee",
        staffCode: "#STF-198",
        tenureLabel: "3 yrs",
        role: "Caregiver",
        shift: "Morning",
        phone: "(555) 301-8890",
        assignedClients: 10,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-211",
        initials: "TN",
        name: "Thanh Nguyen",
        staffCode: "#STF-211",
        tenureLabel: "2 yrs",
        role: "Nurse",
        shift: "Morning",
        phone: "(555) 301-4471",
        assignedClients: 0,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-101",
        initials: "SJ",
        name: "Sarah Johnson",
        staffCode: "#STF-101",
        tenureLabel: "6 yrs",
        role: "Manager",
        shift: "Morning",
        phone: "(555) 214-8890",
        assignedClients: 0,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-176",
        initials: "DO",
        name: "David Okoye",
        staffCode: "#STF-176",
        tenureLabel: "4 yrs",
        role: "Caregiver",
        shift: "Night",
        phone: "(555) 301-6620",
        assignedClients: 12,
        dutyStatus: "Off Duty",
      },
      {
        id: "stf-189",
        initials: "GA",
        name: "Grace Ahn",
        staffCode: "#STF-189",
        tenureLabel: "3 yrs",
        role: "Activities Coordinator",
        shift: "Evening",
        phone: "(555) 301-9012",
        assignedClients: 7,
        dutyStatus: "On Leave",
      },
    ],
    staffSidebar: {
      coverageStatusLabel: "Fully Covered",
      shiftCoverage: [
        { shift: "Morning", hoursLabel: "6:00 AM – 2:00 PM", count: 5 },
        { shift: "Evening", hoursLabel: "2:00 PM – 10:00 PM", count: 4 },
        { shift: "Night", hoursLabel: "10:00 PM – 6:00 AM", count: 2 },
      ],
      roleBreakdown: [
        { role: "Caregiver", count: 11 },
        { role: "Nurse", count: 4 },
        { role: "Activities Coordinator", count: 2 },
        { role: "Manager", count: 1 },
      ],
    },

    scheduleWeek: [
      { dayLabel: "MON", dateLabel: "10", fullDateLabel: "Monday, March 10", events: [] },
      { dayLabel: "TUE", dateLabel: "11", fullDateLabel: "Tuesday, March 11", events: [] },
      {
        dayLabel: "WED",
        dateLabel: "12",
        fullDateLabel: "Wednesday, March 12",
        events: [
          {
            id: "ev-1",
            time: "08:00",
            title: "Medication Round",
            category: "Medication",
            assignee: "Sarah Williams",
            detail: "John Doe · Room 214",
            status: "Completed",
          },
          {
            id: "ev-2",
            time: "09:30",
            title: "Morning Exercise Group",
            category: "Activity",
            assignee: "Grace Ahn",
            detail: "Group · 8 clients · Activity Hall",
            status: "In Progress",
          },
          {
            id: "ev-3",
            time: "11:00",
            title: "Physician Visit",
            category: "Visit",
            assignee: "Dr. Alan Reed",
            detail: "Harold Weiss · Room 208",
            status: "Upcoming",
          },
          {
            id: "ev-4",
            time: "12:30",
            title: "Lunch Service & Nutrition Check",
            category: "Meal",
            assignee: "Marcus Lee",
            detail: "All residents · Dining Hall",
            status: "Upcoming",
          },
          {
            id: "ev-5",
            time: "14:00",
            title: "Afternoon Medication Round",
            category: "Medication",
            assignee: "Rina Patel",
            detail: "12 clients · Floors 1–3",
            status: "Due Soon",
          },
        ],
      },
      { dayLabel: "THU", dateLabel: "13", fullDateLabel: "Thursday, March 13", events: [] },
      { dayLabel: "FRI", dateLabel: "14", fullDateLabel: "Friday, March 14", events: [] },
      { dayLabel: "SAT", dateLabel: "15", fullDateLabel: "Saturday, March 15", events: [] },
      { dayLabel: "SUN", dateLabel: "16", fullDateLabel: "Sunday, March 16", events: [] },
    ],
    scheduleStats: {
      todaysEvents: 14,
      scheduledActivities: 9,
      pendingTasks: 3,
      staffCoveragePercent: 100,
    },
    scheduleSidebar: {
      upcoming: [
        { timeLabel: "11:00", periodLabel: "AM", title: "Physician Visit", initials: "AR", detail: "Dr. Alan Reed · Rm 208", category: "Visit" },
        { timeLabel: "12:30", periodLabel: "PM", title: "Lunch Service", initials: "ML", detail: "Marcus Lee · Dining Hall", category: "Meal" },
        { timeLabel: "02:00", periodLabel: "PM", title: "Afternoon Medication Round", initials: "RP", detail: "Rina Patel · Floors 1–3", category: "Medication" },
        { timeLabel: "03:30", periodLabel: "PM", title: "Family Visit", initials: "TN", detail: "Thanh Nguyen · Room 301", category: "Visit" },
        { timeLabel: "05:00", periodLabel: "PM", title: "Evening Handover", initials: "GA", detail: "Grace Ahn · Nurse Station", category: "Handover" },
      ],
    },

    dailyLogs: [
      {
        id: "log-1",
        time: "09:30 AM",
        category: "Care",
        title: "Daily Care Check",
        staffInitials: "SW",
        staffName: "Sarah Williams",
        clientDetail: "John Doe · Room 214",
        notes: "Vitals recorded successfully. BP 128/82, temp 36.7°C. Client alert and comfortable, no concerns noted.",
      },
      {
        id: "log-2",
        time: "10:15 AM",
        category: "Medication",
        title: "Morning Medication Administered",
        staffInitials: "RP",
        staffName: "Rina Patel",
        clientDetail: "Dorothy Adams · Room 301",
        notes: "Metformin 500mg & Lisinopril 10mg administered as prescribed. Client tolerated well.",
      },
      {
        id: "log-3",
        time: "11:45 AM",
        category: "Activity",
        title: "Group Activity — Music Therapy",
        staffInitials: "GA",
        staffName: "Grace Ahn",
        clientDetail: "Group · 8 clients",
        notes: "Session held in activity hall. Positive engagement overall. Awaiting supervisor sign-off on participation records.",
        status: "Pending Review",
      },
      {
        id: "log-4",
        time: "12:30 PM",
        category: "Meal",
        title: "Lunch Intake Documentation",
        staffInitials: "ML",
        staffName: "Marcus Lee",
        clientDetail: "Harold Weiss · Room 208",
        notes: "Intake percentage not recorded. Documentation incomplete — requires follow-up before end of shift.",
        status: "Missing",
      },
      {
        id: "log-5",
        time: "01:20 PM",
        category: "Clinical",
        title: "Repositioning & Skin Check",
        staffInitials: "TN",
        staffName: "Thanh Nguyen",
        clientDetail: "James Carter · Room 112",
        notes: "Client repositioned to left side. Skin integrity intact, no pressure areas observed. Next check due 03:20 PM.",
      },
    ],
    dailyLogsStats: {
      todaysLogs: 32,
      completed: 25,
      pendingReview: 5,
      incidents: 2,
    },
    dailyLogsSidebar: {
      alerts: [
        {
          title: "Missing documentation",
          detail: "Lunch intake for Harold Weiss (Rm 208) not recorded by Marcus Lee",
          sinceLabel: "Due before shift end",
          actionLabel: "Complete",
          tone: "danger",
        },
        {
          title: "Pending supervisor review",
          detail: "Music Therapy session log by Grace Ahn awaiting sign-off",
          sinceLabel: "Submitted 11:45 AM",
          actionLabel: "Review",
          tone: "warning",
        },
      ],
      documentationProgress: {
        completionPercent: 78,
        completedCount: 25,
        pendingCount: 5,
        missingCount: 2,
      },
    },
  },
  {
    id: "res-oak-haven",
    name: "Oak Haven Manor",
    type: "Assisted Living",
    status: "Active",
    address: "124 Oak St, Seattle, WA",
    capacityTotal: 10,
    capacityUsed: 8,
    activeClients: 8,
    assignedStaff: 12,
    primaryManager: "Sarah Jenkins",
    gpsRadiusMeters: 50,
    residenceCode: "#RES-0104",
    contactNumber: "+1 (555) 118-2249",
    admittedThisWeek: 1,
    gps: { lat: 47.6205, lng: -122.3212 },
    geofenceRadiusMeters: 50,
    primaryContact: {
      name: "Sarah Jenkins",
      initials: "SJ",
      role: "Facility Manager",
      tenureLabel: "4 years at Acme Care",
      phone: "+1 (555) 118-2249",
      email: "s.jenkins@acmecare.com",
    },
    todayGlance: { dailyLogsToday: 4, openIncidents: 0 },
    lastUpdatedLabel: "Last updated 21 minutes ago",

    clients: [
      {
        id: "cl-2001",
        initials: "AK",
        name: "Alice King",
        age: 84,
        clientCode: "#CL-2001",
        room: "104 / A",
        careLevel: "Medium",
        assignedStaffInitials: "PN",
        assignedStaff: "Priya Nair",
        medicationStatus: "On Track",
        lastActivityLabel: "25 min ago",
        status: "Active",
        carePlanActive: true,
      },
      {
        id: "cl-2002",
        initials: "BT",
        name: "Bruce Tran",
        age: 76,
        clientCode: "#CL-2002",
        room: "106 / B",
        careLevel: "Low",
        assignedStaffInitials: "PN",
        assignedStaff: "Priya Nair",
        medicationStatus: "Due Soon",
        medicationTimeLabel: "Due 3:00 PM",
        lastActivityLabel: "1 hr ago",
        status: "Active",
        carePlanActive: true,
      },
      {
        id: "cl-2003",
        initials: "CM",
        name: "Carla Mendes",
        age: 90,
        clientCode: "#CL-2003",
        room: "110 / A",
        careLevel: "High",
        assignedStaffInitials: "NK",
        assignedStaff: "Noah Kim",
        medicationStatus: "On Track",
        lastActivityLabel: "2 hr ago",
        status: "Review",
        carePlanActive: true,
        careReviewDue: true,
      },
      {
        id: "cl-2004",
        initials: "DR",
        name: "Diane Ross",
        age: 79,
        clientCode: "#CL-2004",
        room: "112 / C",
        careLevel: "Medium",
        assignedStaffInitials: "NK",
        assignedStaff: "Noah Kim",
        medicationStatus: "On Track",
        lastActivityLabel: "3 hr ago",
        status: "Active",
        carePlanActive: true,
      },
    ],
    clientsSidebar: {
      alerts: [
        {
          title: "Care plan review required",
          detail: "Carla Mendes · Room 110 — 90-day review due this week",
          sinceLabel: "Due in 2 days",
          actionLabel: "Review",
          tone: "warning",
        },
      ],
      careLevelMix: [
        { level: "Low", count: 1 },
        { level: "Medium", count: 4 },
        { level: "High", count: 3 },
      ],
    },

    staff: [
      {
        id: "stf-301",
        initials: "PN",
        name: "Priya Nair",
        staffCode: "#STF-301",
        tenureLabel: "3 yrs",
        role: "Caregiver",
        shift: "Morning",
        phone: "(555) 118-4471",
        assignedClients: 4,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-302",
        initials: "NK",
        name: "Noah Kim",
        staffCode: "#STF-302",
        tenureLabel: "2 yrs",
        role: "Caregiver",
        shift: "Evening",
        phone: "(555) 118-9082",
        assignedClients: 4,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-303",
        initials: "SJ",
        name: "Sarah Jenkins",
        staffCode: "#STF-303",
        tenureLabel: "4 yrs",
        role: "Manager",
        shift: "Morning",
        phone: "(555) 118-2249",
        assignedClients: 0,
        dutyStatus: "On Duty",
      },
    ],
    staffSidebar: {
      coverageStatusLabel: "Fully Covered",
      shiftCoverage: [
        { shift: "Morning", hoursLabel: "6:00 AM – 2:00 PM", count: 2 },
        { shift: "Evening", hoursLabel: "2:00 PM – 10:00 PM", count: 1 },
        { shift: "Night", hoursLabel: "10:00 PM – 6:00 AM", count: 0 },
      ],
      roleBreakdown: [
        { role: "Caregiver", count: 2 },
        { role: "Manager", count: 1 },
      ],
    },

    scheduleWeek: [
      { dayLabel: "MON", dateLabel: "10", fullDateLabel: "Monday, March 10", events: [] },
      { dayLabel: "TUE", dateLabel: "11", fullDateLabel: "Tuesday, March 11", events: [] },
      {
        dayLabel: "WED",
        dateLabel: "12",
        fullDateLabel: "Wednesday, March 12",
        events: [
          {
            id: "ev-oh-1",
            time: "09:00",
            title: "Medication Round",
            category: "Medication",
            assignee: "Priya Nair",
            detail: "4 clients",
            status: "Completed",
          },
          {
            id: "ev-oh-2",
            time: "13:00",
            title: "Family Visit — Carla Mendes",
            category: "Visit",
            assignee: "Noah Kim",
            detail: "Room 110",
            status: "Upcoming",
          },
        ],
      },
      { dayLabel: "THU", dateLabel: "13", fullDateLabel: "Thursday, March 13", events: [] },
      { dayLabel: "FRI", dateLabel: "14", fullDateLabel: "Friday, March 14", events: [] },
      { dayLabel: "SAT", dateLabel: "15", fullDateLabel: "Saturday, March 15", events: [] },
      { dayLabel: "SUN", dateLabel: "16", fullDateLabel: "Sunday, March 16", events: [] },
    ],
    scheduleStats: {
      todaysEvents: 2,
      scheduledActivities: 1,
      pendingTasks: 0,
      staffCoveragePercent: 100,
    },
    scheduleSidebar: {
      upcoming: [
        { timeLabel: "01:00", periodLabel: "PM", title: "Family Visit — Carla Mendes", initials: "NK", detail: "Noah Kim · Room 110", category: "Visit" },
      ],
    },

    dailyLogs: [
      {
        id: "log-oh-1",
        time: "08:45 AM",
        category: "Medication",
        title: "Morning Medication Administered",
        staffInitials: "PN",
        staffName: "Priya Nair",
        clientDetail: "Alice King · Room 104",
        notes: "Medication administered on schedule, no adverse reaction observed.",
      },
      {
        id: "log-oh-2",
        time: "11:10 AM",
        category: "Care",
        title: "Daily Care Check",
        staffInitials: "NK",
        staffName: "Noah Kim",
        clientDetail: "Diane Ross · Room 112",
        notes: "Vitals within normal range, client in good spirits.",
      },
    ],
    dailyLogsStats: {
      todaysLogs: 4,
      completed: 4,
      pendingReview: 0,
      incidents: 0,
    },
    dailyLogsSidebar: {
      alerts: [],
      documentationProgress: {
        completionPercent: 100,
        completedCount: 4,
        pendingCount: 0,
        missingCount: 0,
      },
    },
  },
  {
    id: "res-maple-ridge",
    name: "Maple Ridge Estate",
    type: "Memory Care",
    status: "Full Capacity",
    address: "455 Maple Ave, Bellevue, WA",
    capacityTotal: 15,
    capacityUsed: 15,
    activeClients: 15,
    assignedStaff: 18,
    primaryManager: "Robert Chen",
    gpsRadiusMeters: 100,
    residenceCode: "#RES-0177",
    contactNumber: "+1 (555) 331-7742",
    admittedThisWeek: 0,
    gps: { lat: 47.6101, lng: -122.2015 },
    geofenceRadiusMeters: 100,
    primaryContact: {
      name: "Robert Chen",
      initials: "RC",
      role: "Facility Manager",
      tenureLabel: "5 years at Acme Care",
      phone: "+1 (555) 331-7742",
      email: "r.chen@acmecare.com",
    },
    todayGlance: { dailyLogsToday: 9, openIncidents: 0 },
    lastUpdatedLabel: "Last updated 3 minutes ago",

    clients: [
      {
        id: "cl-3001",
        initials: "WP",
        name: "Walter Price",
        age: 87,
        clientCode: "#CL-3001",
        room: "402 / A",
        careLevel: "High",
        assignedStaffInitials: "LO",
        assignedStaff: "Lena Ortiz",
        medicationStatus: "On Track",
        lastActivityLabel: "18 min ago",
        status: "Active",
        carePlanActive: true,
      },
      {
        id: "cl-3002",
        initials: "NG",
        name: "Nancy Grant",
        age: 83,
        clientCode: "#CL-3002",
        room: "404 / B",
        careLevel: "High",
        assignedStaffInitials: "LO",
        assignedStaff: "Lena Ortiz",
        medicationStatus: "On Track",
        lastActivityLabel: "50 min ago",
        status: "Active",
        carePlanActive: true,
      },
      {
        id: "cl-3003",
        initials: "FH",
        name: "Frank Hughes",
        age: 91,
        clientCode: "#CL-3003",
        room: "408 / A",
        careLevel: "Medium",
        assignedStaffInitials: "OD",
        assignedStaff: "Oscar Diaz",
        medicationStatus: "Due Soon",
        medicationTimeLabel: "Due 5:00 PM",
        lastActivityLabel: "1 hr ago",
        status: "Observation",
        carePlanActive: true,
      },
    ],
    clientsSidebar: {
      alerts: [],
      careLevelMix: [
        { level: "Low", count: 2 },
        { level: "Medium", count: 6 },
        { level: "High", count: 7 },
      ],
    },

    staff: [
      {
        id: "stf-401",
        initials: "LO",
        name: "Lena Ortiz",
        staffCode: "#STF-401",
        tenureLabel: "4 yrs",
        role: "Caregiver",
        shift: "Morning",
        phone: "(555) 331-1120",
        assignedClients: 7,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-402",
        initials: "OD",
        name: "Oscar Diaz",
        staffCode: "#STF-402",
        tenureLabel: "2 yrs",
        role: "Nurse",
        shift: "Evening",
        phone: "(555) 331-4482",
        assignedClients: 8,
        dutyStatus: "On Duty",
      },
      {
        id: "stf-403",
        initials: "RC",
        name: "Robert Chen",
        staffCode: "#STF-403",
        tenureLabel: "5 yrs",
        role: "Manager",
        shift: "Morning",
        phone: "(555) 331-7742",
        assignedClients: 0,
        dutyStatus: "On Duty",
      },
    ],
    staffSidebar: {
      coverageStatusLabel: "Fully Covered",
      shiftCoverage: [
        { shift: "Morning", hoursLabel: "6:00 AM – 2:00 PM", count: 2 },
        { shift: "Evening", hoursLabel: "2:00 PM – 10:00 PM", count: 1 },
        { shift: "Night", hoursLabel: "10:00 PM – 6:00 AM", count: 0 },
      ],
      roleBreakdown: [
        { role: "Caregiver", count: 1 },
        { role: "Nurse", count: 1 },
        { role: "Manager", count: 1 },
      ],
    },

    scheduleWeek: [
      { dayLabel: "MON", dateLabel: "10", fullDateLabel: "Monday, March 10", events: [] },
      { dayLabel: "TUE", dateLabel: "11", fullDateLabel: "Tuesday, March 11", events: [] },
      {
        dayLabel: "WED",
        dateLabel: "12",
        fullDateLabel: "Wednesday, March 12",
        events: [
          {
            id: "ev-mr-1",
            time: "10:00",
            title: "Memory Care Music Session",
            category: "Activity",
            assignee: "Oscar Diaz",
            detail: "Group · 6 clients",
            status: "Upcoming",
          },
        ],
      },
      { dayLabel: "THU", dateLabel: "13", fullDateLabel: "Thursday, March 13", events: [] },
      { dayLabel: "FRI", dateLabel: "14", fullDateLabel: "Friday, March 14", events: [] },
      { dayLabel: "SAT", dateLabel: "15", fullDateLabel: "Saturday, March 15", events: [] },
      { dayLabel: "SUN", dateLabel: "16", fullDateLabel: "Sunday, March 16", events: [] },
    ],
    scheduleStats: {
      todaysEvents: 1,
      scheduledActivities: 1,
      pendingTasks: 0,
      staffCoveragePercent: 100,
    },
    scheduleSidebar: { upcoming: [] },

    dailyLogs: [
      {
        id: "log-mr-1",
        time: "09:00 AM",
        category: "Clinical",
        title: "Weekly Wellness Check",
        staffInitials: "OD",
        staffName: "Oscar Diaz",
        clientDetail: "Walter Price · Room 402",
        notes: "No new concerns. Client stable, mobility unchanged since last check.",
      },
    ],
    dailyLogsStats: {
      todaysLogs: 9,
      completed: 8,
      pendingReview: 1,
      incidents: 0,
    },
    dailyLogsSidebar: {
      alerts: [
        {
          title: "Pending supervisor review",
          detail: "Weekly wellness check by Oscar Diaz awaiting sign-off",
          sinceLabel: "Submitted 9:00 AM",
          actionLabel: "Review",
          tone: "warning",
        },
      ],
      documentationProgress: {
        completionPercent: 89,
        completedCount: 8,
        pendingCount: 1,
        missingCount: 0,
      },
    },
  },
];

function toSummary(detail: ResidenceDetail): ResidenceSummary {
  return {
    id: detail.id,
    name: detail.name,
    address: detail.address,
    type: detail.type,
    capacityUsed: detail.capacityUsed,
    capacityTotal: detail.capacityTotal,
    activeClients: detail.activeClients,
    assignedStaff: detail.assignedStaff,
    primaryManager: detail.primaryManager,
    status: detail.status,
    gpsRadiusMeters: detail.gpsRadiusMeters,
  };
}

/**
 * Async so swapping in a real API call later only touches this file —
 * callers already treat this as a network request.
 */
export async function getResidences(params?: {
  search?: string;
  status?: ResidenceStatus | "all";
}): Promise<ResidenceSummary[]> {
  const query = params?.search?.trim().toLowerCase();
  const status = params?.status;

  return RESIDENCE_DETAILS.map(toSummary).filter((residence) => {
    const matchesSearch =
      !query ||
      residence.name.toLowerCase().includes(query) ||
      residence.primaryManager.toLowerCase().includes(query);
    const matchesStatus =
      !status || status === "all" || residence.status === status;
    return matchesSearch && matchesStatus;
  });
}

export async function getResidenceDetail(
  id: string,
): Promise<ResidenceDetail | undefined> {
  return RESIDENCE_DETAILS.find((residence) => residence.id === id);
}
