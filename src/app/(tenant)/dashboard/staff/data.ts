export type StaffEmploymentType = "Full-Time" | "Part-Time" | "Contract" | "PRN";
export type StaffCertificationStatus = "Valid" | "Expiring" | "Expired";
export type StaffTrainingStatus = "Complete" | "In Progress" | "Not Started";
export type StaffDutyStatus = "Active" | "On Leave";

export interface StaffDirectoryRow {
  id: string;
  staffCode: string;
  name: string;
  initials: string;
  avatarColor: string;
  email: string;
  role: string;
  employmentType: StaffEmploymentType;
  primaryResidence: string;
  certificationStatus: StaffCertificationStatus;
  certificationNote?: string;
  trainingStatus: StaffTrainingStatus;
  dutyStatus: StaffDutyStatus;
}

const STAFF: StaffDirectoryRow[] = [
  {
    id: "stf-2201",
    staffCode: "S-2201",
    name: "Sarah Jenkins, RN",
    initials: "SJ",
    avatarColor: "#2A5DA6",
    email: "s.jenkins@mediflow.com",
    role: "Head Nurse",
    employmentType: "Full-Time",
    primaryResidence: "Oakwood Gardens",
    certificationStatus: "Valid",
    trainingStatus: "Complete",
    dutyStatus: "Active",
  },
  {
    id: "stf-2202",
    staffCode: "S-2202",
    name: "Marcus Chen",
    initials: "MC",
    avatarColor: "#5C6B80",
    email: "m.chen@mediflow.com",
    role: "Caregiver",
    employmentType: "Part-Time",
    primaryResidence: "Pinecrest Assisted",
    certificationStatus: "Expiring",
    certificationNote: "12D",
    trainingStatus: "Complete",
    dutyStatus: "Active",
  },
  {
    id: "stf-2203",
    staffCode: "S-2203",
    name: "Elena Rodriguez",
    initials: "ER",
    avatarColor: "#7656D6",
    email: "e.rod@mediflow.com",
    role: "Facility Manager",
    employmentType: "Full-Time",
    primaryResidence: "Oakwood Gardens",
    certificationStatus: "Valid",
    trainingStatus: "Complete",
    dutyStatus: "Active",
  },
  {
    id: "stf-2204",
    staffCode: "S-2204",
    name: "Jordan Smith",
    initials: "JS",
    avatarColor: "#0E7C7B",
    email: "j.smith@mediflow.com",
    role: "LPN Nurse",
    employmentType: "Part-Time",
    primaryResidence: "Multiple (2)",
    certificationStatus: "Expired",
    trainingStatus: "In Progress",
    dutyStatus: "On Leave",
  },
];

export async function getStaff(): Promise<StaffDirectoryRow[]> {
  return STAFF;
}
