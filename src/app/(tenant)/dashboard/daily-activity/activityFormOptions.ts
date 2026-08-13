export const ACTIVITY_TYPE_OPTIONS = [
  { value: "Personal Activity", label: "Personal Activity" },
  { value: "Health Observation", label: "Health Observation" },
  { value: "Medication Related", label: "Medication Related" },
  { value: "Care Activity", label: "Care Activity" },
  { value: "Behaviour Update", label: "Behaviour Update" },
];

export interface ActivityPersonOption {
  id: string;
  name: string;
  subtitle: string;
}

/** Local to this module, mirroring how other modules keep their own picker option lists rather than cross-importing another module's mock data. */
export const ACTIVITY_CLIENT_OPTIONS: ActivityPersonOption[] = [
  { id: "cli-1", name: "Sarah Williams", subtitle: "Sunrise Home · Assisted" },
  { id: "cli-2", name: "James Taylor", subtitle: "Meadow View · Independent" },
  { id: "cli-3", name: "Alice Johnson", subtitle: "Riverbend House · Assisted" },
  { id: "cli-4", name: "Michael Brown", subtitle: "Sunrise Home · Assisted" },
  { id: "cli-5", name: "Evelyn Clark", subtitle: "Meadow View · Assisted" },
  { id: "cli-6", name: "Robert Davis", subtitle: "Riverbend House · Independent" },
];

export const ACTIVITY_STAFF_OPTIONS: ActivityPersonOption[] = [
  { id: "stf-1", name: "Sarah Johnson", subtitle: "Registered Nurse" },
  { id: "stf-2", name: "Nurse Emily", subtitle: "Registered Nurse" },
  { id: "stf-3", name: "Dr. Adams", subtitle: "Physician" },
  { id: "stf-4", name: "Nurse Ravi", subtitle: "Registered Nurse" },
  { id: "stf-5", name: "Carer Lucy", subtitle: "Support Worker" },
];

/** Default staff member the form pre-fills with — matches Figma's sample state, editable via the picker. */
export const DEFAULT_STAFF_MEMBER = ACTIVITY_STAFF_OPTIONS[0];
