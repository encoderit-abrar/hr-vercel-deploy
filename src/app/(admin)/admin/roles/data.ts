import { z } from "zod";

export type RoleType = "staff" | "user";

export const PERMISSION_MODULES = [
  { id: "dashboard", label: "Dashboard" },
  { id: "residences", label: "Residences" },
  { id: "staff", label: "Staff" },
  { id: "scheduling", label: "Scheduling" },
  { id: "attendance", label: "Attendance" },
  { id: "dailyLogs", label: "Daily Logs" },
  { id: "incidents", label: "Incidents" },
  { id: "medicationMar", label: "Medication MAR" },
  { id: "inventory", label: "Inventory" },
  { id: "users", label: "Users" },
  { id: "reportsAnalytics", label: "Reports & Analytics" },
  { id: "complianceAudit", label: "Compliance & Audit" },
  { id: "financePayroll", label: "Finance & Payroll" },
  { id: "documentsManagement", label: "Documents Management" },
  { id: "appointments", label: "Appointments" },
  { id: "supportTickets", label: "Support & Tickets" },
] as const;

export type PermissionModuleId = (typeof PERMISSION_MODULES)[number]["id"];

export const ROLE_PERMISSION_ACTIONS = [
  { id: "view", label: "View" },
  { id: "create", label: "Create" },
  { id: "edit", label: "Edit" },
  { id: "delete", label: "Delete" },
] as const;

export type RolePermissionActionId = (typeof ROLE_PERMISSION_ACTIONS)[number]["id"];

export type ModulePermissions = Record<RolePermissionActionId, boolean>;
export type RolePermissions = Record<PermissionModuleId, ModulePermissions>;

export const TOTAL_PERMISSION_COUNT =
  PERMISSION_MODULES.length * ROLE_PERMISSION_ACTIONS.length;

function emptyModulePermissions(): ModulePermissions {
  return { view: false, create: false, edit: false, delete: false };
}

export function createEmptyPermissions(): RolePermissions {
  return Object.fromEntries(
    PERMISSION_MODULES.map((module) => [module.id, emptyModulePermissions()]),
  ) as RolePermissions;
}

function modulePermissions(actions: RolePermissionActionId[]): ModulePermissions {
  return {
    view: actions.includes("view"),
    create: actions.includes("create"),
    edit: actions.includes("edit"),
    delete: actions.includes("delete"),
  };
}

export function countEnabledPermissions(permissions: RolePermissions): number {
  return Object.values(permissions).reduce(
    (total, actions) => total + Object.values(actions).filter(Boolean).length,
    0,
  );
}

export function countModulesWithAnyPermission(permissions: RolePermissions): number {
  return Object.values(permissions).filter((actions) =>
    Object.values(actions).some(Boolean),
  ).length;
}

const roleFormSchema = z.object({
  name: z.string().min(1, "Role name is required"),
  description: z.string().optional(),
  type: z.enum(["staff", "user"]),
  active: z.boolean(),
  permissions: z.custom<RolePermissions>(),
});

export type RoleFormValues = z.infer<typeof roleFormSchema>;
export { roleFormSchema };

export interface Role extends RoleFormValues {
  id: string;
  userCount: number;
}

export function createEmptyRoleFormValues(): RoleFormValues {
  return {
    name: "",
    description: "",
    type: "user",
    active: true,
    permissions: createEmptyPermissions(),
  };
}

export function roleToFormValues(role: Role): RoleFormValues {
  // Role is a structural superset of RoleFormValues (adds `id`/`userCount`),
  // so it's already assignable — no need to strip anything.
  return role;
}

export function formValuesToRole(
  values: RoleFormValues,
  existing?: Pick<Role, "id" | "userCount">,
): Role {
  return {
    id: existing?.id ?? crypto.randomUUID(),
    userCount: existing?.userCount ?? 0,
    ...values,
  };
}

export const INITIAL_ROLES: Role[] = [
  {
    id: "1",
    name: "Super Admin",
    description: "Full platform control",
    type: "user",
    active: true,
    userCount: 2,
    permissions: (() => {
      const permissions = createEmptyPermissions();
      for (const permissionModule of PERMISSION_MODULES) {
        permissions[permissionModule.id] = modulePermissions([
          "view",
          "create",
          "edit",
          "delete",
        ]);
      }
      return permissions;
    })(),
  },
  {
    id: "2",
    name: "Care Manager",
    description: "Clinical operations",
    type: "user",
    active: true,
    userCount: 14,
    permissions: {
      ...createEmptyPermissions(),
      residences: modulePermissions(["view", "edit"]),
      staff: modulePermissions(["view", "create", "edit"]),
      scheduling: modulePermissions(["view", "create", "edit", "delete"]),
      attendance: modulePermissions(["view", "edit"]),
      dailyLogs: modulePermissions(["view", "create", "edit"]),
      incidents: modulePermissions(["view", "create", "edit"]),
      medicationMar: modulePermissions(["view", "create", "edit"]),
      inventory: modulePermissions(["view", "edit"]),
      reportsAnalytics: modulePermissions(["view"]),
    },
  },
  {
    id: "3",
    name: "Support Agent",
    description: "Customer support & tickets",
    type: "user",
    active: true,
    userCount: 9,
    permissions: {
      ...createEmptyPermissions(),
      supportTickets: modulePermissions(["view", "create", "edit"]),
      users: modulePermissions(["view"]),
    },
  },
  {
    id: "4",
    name: "Billing Officer",
    description: "Invoicing & payments",
    type: "user",
    active: true,
    userCount: 5,
    permissions: {
      ...createEmptyPermissions(),
      financePayroll: modulePermissions(["view", "create", "edit"]),
      reportsAnalytics: modulePermissions(["view"]),
    },
  },
  {
    id: "5",
    name: "Front Desk",
    description: "Front-of-house coordination",
    type: "staff",
    active: true,
    userCount: 8,
    permissions: createEmptyPermissions(),
  },
  {
    id: "6",
    name: "Read Only",
    description: "View-only access across modules",
    type: "user",
    active: false,
    userCount: 4,
    permissions: (() => {
      const permissions = createEmptyPermissions();
      for (const permissionModule of PERMISSION_MODULES) {
        permissions[permissionModule.id] = modulePermissions(["view"]);
      }
      return permissions;
    })(),
  },
];
