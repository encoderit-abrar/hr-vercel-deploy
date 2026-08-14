import TenantSidebar from "@/app/(tenant)/components/TenantSidebar";
import Navbar from "@/components/shared/Navbar";
import { SidebarCollapseProvider } from "@/components/shared/SidebarCollapseProvider";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ReactQueryProvider>
        <SidebarCollapseProvider>
          <div className="flex h-dvh overflow-hidden bg-muted font-outfit">
            <TenantSidebar />
            <div className="flex h-dvh min-w-0 w-full flex-1 flex-col pt-16 lg:p-[10px] lg:pt-[10px]">
              <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden lg:rounded-[10px] border border-c-eee">
                <Navbar portal="tenant" />
                <main className="min-h-0 min-w-0 flex-1 overflow-auto bg-background">
                  {children}
                </main>
              </div>
            </div>
          </div>
        </SidebarCollapseProvider>
      </ReactQueryProvider>
    </ThemeProvider>
  );
}
