export type ClientCareLevel = "Level 1" | "Level 2" | "Level 3";
export type ClientComplianceStatus = "Complete" | "Missing Docs";
export type ClientDirectoryStatus = "Active" | "On Leave" | "Pending" | "Inactive";

export interface ClientDirectoryRow {
  id: string;
  clientCode: string;
  name: string;
  initials: string;
  avatarColor: string;
  residence: string;
  careLevel: ClientCareLevel;
  dob: string;
  guardianName: string;
  guardianPhone: string;
  medsCount: number;
  compliance: ClientComplianceStatus;
  status: ClientDirectoryStatus;
}

const CLIENTS: ClientDirectoryRow[] = [
  {
    id: "cli-1092",
    clientCode: "C-1092",
    name: "Arthur Benson",
    initials: "AB",
    avatarColor: "#B4805A",
    residence: "Oak Haven",
    careLevel: "Level 2",
    dob: "04/12/1945",
    guardianName: "Robert Benson",
    guardianPhone: "(555) 012-9988",
    medsCount: 8,
    compliance: "Complete",
    status: "Active",
  },
  {
    id: "cli-2144",
    clientCode: "C-2144",
    name: "Eleanor Vance",
    initials: "EV",
    avatarColor: "#5C6B80",
    residence: "Pine Crest",
    careLevel: "Level 3",
    dob: "09/22/1938",
    guardianName: "Mary Vance",
    guardianPhone: "(555) 441-3322",
    medsCount: 12,
    compliance: "Complete",
    status: "On Leave",
  },
  {
    id: "cli-5582",
    clientCode: "C-5582",
    name: "David Miller",
    initials: "DM",
    avatarColor: "#2A5DA6",
    residence: "Oak Haven",
    careLevel: "Level 1",
    dob: "11/05/1952",
    guardianName: "Sarah Miller",
    guardianPhone: "(555) 998-1122",
    medsCount: 4,
    compliance: "Missing Docs",
    status: "Active",
  },
  {
    id: "cli-8812",
    clientCode: "C-8812",
    name: "Linda Zhang",
    initials: "LZ",
    avatarColor: "#7656D6",
    residence: "Pine Crest",
    careLevel: "Level 2",
    dob: "02/17/1949",
    guardianName: "Kevin Zhang",
    guardianPhone: "(555) 776-5544",
    medsCount: 6,
    compliance: "Complete",
    status: "Active",
  },
  {
    id: "cli-3441",
    clientCode: "C-3441",
    name: "James Wilson",
    initials: "JW",
    avatarColor: "#5C6B80",
    residence: "Oak Haven",
    careLevel: "Level 1",
    dob: "07/30/1958",
    guardianName: "Amy Wilson",
    guardianPhone: "(555) 223-1100",
    medsCount: 3,
    compliance: "Missing Docs",
    status: "Pending",
  },
];

export async function getClients(): Promise<ClientDirectoryRow[]> {
  return CLIENTS;
}
