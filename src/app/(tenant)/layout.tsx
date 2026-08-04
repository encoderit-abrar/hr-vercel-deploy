import TenantSidebar from "@/app/(tenant)/components/TenantSidebar";
import Navbar from "@/components/shared/Navbar";
import { SidebarCollapseProvider } from "@/components/shared/SidebarCollapseProvider";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <SidebarCollapseProvider>
        <div className="flex bg-[#F4F4F6] font-outfit lg:min-h-dvh">
          <TenantSidebar />
          <div className="flex min-h-dvh w-full flex-1 flex-col pt-16 lg:p-[10px] lg:pt-[10px]">
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:rounded-[10px] border border-c-eee">
              <Navbar />
              <main className="min-h-0 flex-1 overflow-auto bg-[#FBFBFB]">
                {children}
              </main>
            </div>
          </div>
        </div>
      </SidebarCollapseProvider>
    </ReactQueryProvider>
  );
}
