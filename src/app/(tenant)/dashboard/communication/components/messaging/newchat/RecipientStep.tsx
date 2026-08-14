import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import type { ConversationType } from "../../../data";
import { NEW_CHAT_FAMILY_DIRECTORY, NEW_CHAT_STAFF_DIRECTORY, RESIDENCE_OPTIONS } from "../../../newConversationData";
import PersonPicker, { type PersonPickerOption } from "./PersonPicker";

const STAFF_OPTIONS: PersonPickerOption[] = NEW_CHAT_STAFF_DIRECTORY.map((s) => ({
  id: s.id,
  name: s.name,
  subtitle: `${s.role} · ${s.residence}`,
}));

const FAMILY_OPTIONS: PersonPickerOption[] = NEW_CHAT_FAMILY_DIRECTORY.map((f) => ({
  id: f.id,
  name: f.name,
  subtitle: `${f.relation} of ${f.residentName} · ${f.residence}`,
}));

export interface RecipientStepProps {
  type: ConversationType;
  staffIds: string[];
  onStaffIdsChange: (ids: string[]) => void;
  familyId: string;
  onFamilyIdChange: (id: string) => void;
  groupName: string;
  onGroupNameChange: (value: string) => void;
  residence: string;
  onResidenceChange: (value: string) => void;
}

export default function RecipientStep({
  type,
  staffIds,
  onStaffIdsChange,
  familyId,
  onFamilyIdChange,
  groupName,
  onGroupNameChange,
  residence,
  onResidenceChange,
}: RecipientStepProps) {
  if (type === "Direct") {
    return (
      <PersonPicker
        label="Staff Member"
        placeholder="Search staff by name or role..."
        options={STAFF_OPTIONS}
        value={staffIds}
        onChange={onStaffIdsChange}
      />
    );
  }

  if (type === "Family") {
    return (
      <PersonPicker
        label="Family Contact"
        placeholder="Search family contacts, residents..."
        options={FAMILY_OPTIONS}
        value={familyId ? [familyId] : []}
        onChange={(ids) => onFamilyIdChange(ids[0] ?? "")}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
        <TextField label="Group Name" required placeholder="e.g. Maple House Evening Shift" value={groupName} onChange={(e) => onGroupNameChange(e.target.value)} />
        <SelectField label="Residence" placeholder="Select residence" options={RESIDENCE_OPTIONS} value={residence} onValueChange={(v) => onResidenceChange(v ?? "")} />
      </div>
      <PersonPicker
        label="Group Members"
        placeholder="Add staff to this group..."
        options={STAFF_OPTIONS}
        value={staffIds}
        onChange={onStaffIdsChange}
        multiple
      />
    </div>
  );
}
