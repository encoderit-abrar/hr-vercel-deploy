"use client";

import Tags from "@/components/shared/Tags";
import SimpleTable from "@/components/shared/SimpleTable";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";

type Organization = {
  name: string;
  initials: string;
  avatarBg: string;
  tenantId: string;
  plan: "Enterprise" | "Professional" | "Standard";
  users: number;
  joinedOn: string;
  status: "Active" | "Trial";
};

const ORGANIZATIONS: Organization[] = [
  {
    name: "Acme Corporation",
    initials: "AC",
    avatarBg: "bg-primary",
    tenantId: "TEN-000128",
    plan: "Enterprise",
    users: 350,
    joinedOn: "Jun 10, 2024",
    status: "Active",
  },
  {
    name: "Globex IndustriesAcme Corporation",
    initials: "GI",
    avatarBg: "bg-accent-violet",
    tenantId: "TEN-000131",
    plan: "Professional",
    users: 120,
    joinedOn: "Jun 8, 2024",
    status: "Active",
  },
  {
    name: "Northwind Solutions Acmeon Acme Corporation Acme Corporation Acme CorporationNorthwind Solutions Acmeon Acme Corporation Acme Corporation Acme Corporation Northwind Solutions Acmeon Acme Corporation Acme Corporation Acme Corporation",
    initials: "NS",
    avatarBg: "bg-secondary",
    tenantId: "TEN-000134",
    plan: "Standard",
    users: 8,
    joinedOn: "Jun 5, 2024",
    status: "Trial",
  },
  {
    name: "Blue Dart Services",
    initials: "BD",
    avatarBg: "bg-warning",
    tenantId: "TEN-000140",
    plan: "Professional",
    users: 64,
    joinedOn: "Jun 3, 2024",
    status: "Active",
  },
  {
    name: "TechSphere LLC",
    initials: "TL",
    avatarBg: "bg-info",
    tenantId: "TEN-000145",
    plan: "Enterprise",
    users: 210,
    joinedOn: "May 30, 2024",
    status: "Active",
  },
];

const PLAN_STYLES: Record<Organization["plan"], string> = {
  Enterprise: "bg-info-bg text-primary",
  Professional: "bg-[#E7F4F4] dark:bg-[#12302f] text-secondary",
  Standard: "bg-warning-bg text-warning-strong",
};

const columns: ColumnDef<Organization>[] = [
  {
    accessorKey: "name",
    header: "Organization",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-[34px] shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white",
            row.original.avatarBg,
          )}
        >
          {row.original.initials}
        </div>
        <p className="max-w-[200px] xl:max-w-[350px] truncate font-semibold text-primary-navy-dark">
          {row.original.name}
        </p>
      </div>
    ),
  },
  {
    accessorKey: "tenantId",
    header: "Tenant ID",
    cell: ({ getValue }) => (
      <span className="text-info">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ getValue }) => {
      const plan = getValue<Organization["plan"]>();
      return (
        <Tags
          variant="neutral"
          className={cn("rounded-[6px]", PLAN_STYLES[plan])}
        >
          {plan}
        </Tags>
      );
    },
  },
  {
    accessorKey: "users",
    header: "Users",
    cell: ({ getValue }) => (
      <span className="font-semibold text-[#334155] dark:text-foreground">{getValue<number>()}</span>
    ),
  },
  {
    accessorKey: "joinedOn",
    header: "Joined On",
    cell: ({ getValue }) => (
      <span className="text-info">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <Tags variant="success" dot size="sm">
        {getValue<string>()}
      </Tags>
    ),
  },
];

export default function RecentOrganizationsCard() {
  return (
    <SimpleTable
      columns={columns}
      data={ORGANIZATIONS}
      toolbar={
        <div className="flex items-center justify-between p-5">
          <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
            Recent Organizations
          </h3>
          <button
            type="button"
            className="text-[13px] font-semibold text-secondary transition-colors hover:text-secondary-teal-hover"
          >
            View All
          </button>
        </div>
      }
    />
  );
}
