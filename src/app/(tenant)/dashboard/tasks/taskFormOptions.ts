export const TASK_RESIDENCE_OPTIONS = [
  { value: "Meadow View", label: "Meadow View" },
  { value: "Riverbend House", label: "Riverbend House" },
  { value: "Sunrise House", label: "Sunrise House" },
  { value: "Maple Grove Residence", label: "Maple Grove Residence" },
];

/** Local to this module, mirroring how other modules keep their own picker option lists rather than cross-importing another module's mock data. */
export const TASK_ROOM_AREA_OPTIONS: Record<string, { value: string; label: string }[]> = {
  "Meadow View": [
    { value: "Kitchen", label: "Kitchen" },
    { value: "Common Room", label: "Common Room" },
    { value: "Room 4", label: "Room 4" },
  ],
  "Riverbend House": [
    { value: "Kitchen", label: "Kitchen" },
    { value: "Fridge Store", label: "Fridge Store" },
    { value: "Room 2", label: "Room 2" },
  ],
  "Sunrise House": [
    { value: "Client Suite", label: "Client Suite" },
    { value: "Medication Room", label: "Medication Room" },
  ],
  "Maple Grove Residence": [
    { value: "Common areas & shared facilities", label: "Common areas & shared facilities" },
    { value: "Kitchen", label: "Kitchen" },
    { value: "Fire Safety Points", label: "Fire Safety Points" },
  ],
};

export interface TaskPersonOption {
  id: string;
  name: string;
  subtitle: string;
}

export const TASK_STAFF_OPTIONS: TaskPersonOption[] = [
  { id: "stf-1", name: "Sarah Jones", subtitle: "Head Nurse (RN)" },
  { id: "stf-2", name: "David Lee", subtitle: "Support Worker" },
  { id: "stf-3", name: "Maria Chen", subtitle: "Support Worker" },
  { id: "stf-4", name: "James Wilson", subtitle: "Maintenance Lead" },
];

export const TASK_CLIENT_OPTIONS: TaskPersonOption[] = [
  { id: "cli-1", name: "Arthur Morgan", subtitle: "Client · Green Valley Apts." },
  { id: "cli-2", name: "Dorothy Mercer", subtitle: "Client · #CLT-1187" },
];

/** Suggested assignee shown in the create modal — a static demo suggestion, not a real recommendation engine. */
export const SUGGESTED_ASSIGNEE = TASK_STAFF_OPTIONS[0];

export const TASK_FREQUENCY_OPTIONS = [
  { value: "Daily", label: "Daily" },
  { value: "Weekly", label: "Weekly" },
  { value: "Monthly", label: "Monthly" },
];

export const TASK_ROTATION_OPTIONS = [
  { value: "Fixed Assignee", label: "Fixed Assignee" },
  { value: "Rotating between assigned staff", label: "Rotating between assigned staff" },
];

export const TASK_END_CONDITION_OPTIONS = [
  { value: "Never", label: "Never" },
  { value: "After 12 occurrences", label: "After 12 occurrences" },
  { value: "On a specific date", label: "On a specific date" },
];

export const TASK_PRIORITY_OPTIONS = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];
