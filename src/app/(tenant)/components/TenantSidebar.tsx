"use client";

import Sidebar from "@/components/shared/Sidebar";
import { tenantNavItems } from "@/app/(tenant)/components/tenantNavItems";

export default function TenantSidebar() {
  return <Sidebar navItems={tenantNavItems} />;
}
