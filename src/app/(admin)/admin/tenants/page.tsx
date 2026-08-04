import PageHeading from "@/components/shared/PageHeading";
import { Plus } from "lucide-react";
import CustomerManagementTable from "./components/CustomerManagementTable";

export default function TenantsPage() {
  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Customer Management">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-[10px] bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus size={16} />
          New Customer
        </button>
      </PageHeading>

      <CustomerManagementTable />
    </div>
  );
}
