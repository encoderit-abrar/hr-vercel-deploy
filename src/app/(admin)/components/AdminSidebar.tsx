"use client";

import Sidebar from "@/components/shared/Sidebar";
import { adminNavItems } from "@/app/(admin)/components/adminNavItems";

export default function AdminSidebar() {
  return <Sidebar navItems={adminNavItems} />;
}
