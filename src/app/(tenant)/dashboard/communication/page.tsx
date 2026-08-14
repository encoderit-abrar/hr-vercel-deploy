"use client";

import { Download } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import CommunicationLogsView from "./components/logs/CommunicationLogsView";
import MessagingView from "./components/messaging/MessagingView";

const TABS = [
  { id: "messaging", label: "Messaging" },
  { id: "logs", label: "Communication Logs" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function CommunicationPage() {
  const [activeTab, setActiveTab] = useState<TabId>("messaging");
  const exportFnRef = useRef<() => void>(() => {});

  const registerExport = useCallback((fn: () => void) => {
    exportFnRef.current = fn;
  }, []);

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Communication Center">
        {activeTab === "logs" && (
          <Button type="button" variant="admin-outline" onClick={() => exportFnRef.current()}>
            <Download size={15} />
            Export CSV
          </Button>
        )}
      </PageHeading>

      <div className="flex w-fit gap-1 rounded-[10px] border border-c-eee bg-card p-1.5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 rounded-[8px] px-4 py-2 font-outfit text-[13px] font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab.id ? "bg-secondary text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "messaging" && <MessagingView />}
      {activeTab === "logs" && <CommunicationLogsView registerExport={registerExport} />}
    </div>
  );
}
