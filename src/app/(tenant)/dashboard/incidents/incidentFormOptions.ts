export const INCIDENT_CATEGORY_OPTIONS = [
  { value: "Accident", label: "Accident" },
  { value: "Medication Error/Concern", label: "Medication Error / Concern" },
  { value: "Allegation of Abuse/Neglect", label: "Allegation of Abuse / Neglect" },
  { value: "Medical Attention Required", label: "Medical Attention Required" },
  { value: "Placement Disruption", label: "Placement Disruption" },
  { value: "Self-harm/Self-injury", label: "Self-harm / Self-injury" },
  { value: "Sexually Problematic Behaviours", label: "Sexually Problematic Behaviours" },
  { value: "Suicide Attempt/Suicidal Ideation", label: "Suicide Attempt / Suicidal Ideation" },
  { value: "Absent from Care/Unauthorized Absence", label: "Absent from Care / Unauthorized Absence" },
  { value: "Substance Use/Abuse", label: "Substance Use / Abuse" },
  { value: "Criminal Activity", label: "Criminal Activity" },
  { value: "Death of the Child", label: "Death of the Child" },
  { value: "Weapons", label: "Weapons" },
  { value: "Destruction", label: "Destruction" },
  { value: "Fire", label: "Fire" },
  { value: "Infectious Disease", label: "Infectious Disease" },
  { value: "Injury to Child", label: "Injury to Child" },
  { value: "Injury to Staff/Caregiver", label: "Injury to Staff / Caregiver" },
  { value: "Violence/Aggression", label: "Violence / Aggression" },
  { value: "Victimization", label: "Victimization" },
  { value: "Other", label: "Other" },
];

/** Categories where an extra free-text detail box adds real value, without building out the PDF's full nested checkbox tree. */
export const CATEGORY_DETAIL_PROMPT: Record<string, string> = {
  "Injury to Child": "Describe the level of harm and who was involved (self / peer / staff / community member).",
  "Injury to Staff/Caregiver": "Describe the level of harm and who was involved.",
  "Allegation of Abuse/Neglect": "Describe who the allegation relates to (current staff, peer, parent/guardian, previous caregiver, community member).",
  "Substance Use/Abuse": "Note whether use occurred in or outside of the licensed facility/placement.",
};

export const DETECTED_DURING_OPTIONS = [
  { value: "Medication Round", label: "Medication Round" },
  { value: "Routine Check", label: "Routine Check" },
  { value: "Family Visit", label: "Family Visit" },
  { value: "Shift Handover", label: "Shift Handover" },
  { value: "Meal Time", label: "Meal Time" },
  { value: "Community Outing", label: "Community Outing" },
  { value: "Other", label: "Other" },
];

export const CFS_STATUS_OPTIONS = [
  { value: "ICO", label: "ICO" },
  { value: "SFP", label: "SFP" },
  { value: "CAY", label: "CAY" },
  { value: "PGO", label: "PGO" },
  { value: "CAG", label: "CAG" },
  { value: "TGO", label: "TGO" },
];

export const INVESTIGATION_STATUS_OPTIONS = [
  { value: "Draft", label: "Draft" },
  { value: "Submitted", label: "Submitted" },
  { value: "Under Investigation", label: "Under Investigation" },
];

export interface IncidentPersonOption {
  id: string;
  name: string;
  subtitle: string;
}

/** Local to this module, mirroring how other modules keep their own picker option lists rather than cross-importing another module's mock data. */
export const INCIDENT_CLIENT_OPTIONS: IncidentPersonOption[] = [
  { id: "cli-1", name: "Arthur Morgan", subtitle: "Client · Green Valley Apts." },
  { id: "cli-2", name: "Sarah Connor", subtitle: "Client · Maple Ridge Center" },
  { id: "cli-3", name: "John Marston", subtitle: "Client · Westside Villa" },
  { id: "cli-4", name: "Dorothy Mercer", subtitle: "Client · Sunrise House" },
];

export const INCIDENT_STAFF_OPTIONS: IncidentPersonOption[] = [
  { id: "stf-1", name: "Sarah Williams", subtitle: "Support Worker" },
  { id: "stf-2", name: "Marcus Chen", subtitle: "Support Worker" },
  { id: "stf-3", name: "Elena Rodriguez", subtitle: "Residence Supervisor" },
  { id: "stf-4", name: "David Okoro", subtitle: "Investigator" },
  { id: "stf-5", name: "Priya Nair", subtitle: "Care Coordinator" },
];

export const NOTIFICATION_PARTIES = [
  "Child Intervention Practitioner",
  "Child Intervention Intake and Response Team",
  "Child's Family",
  "Child's Legal Guardian",
  "Agency Director/Manager",
  "Agency On Call",
  "Licensing Officer",
  "Police/RCMP",
  "Medical Services",
  "Therapist/Clinician",
  "Probation",
  "Other",
] as const;
