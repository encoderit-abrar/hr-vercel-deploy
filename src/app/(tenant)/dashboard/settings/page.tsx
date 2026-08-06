"use client";

import PageHeading from "@/components/shared/PageHeading";
import { useState } from "react";
import BillingInvoicesTab from "./components/BillingInvoicesTab";
import GeneralSettingsTab from "./components/GeneralSettingsTab";
import NotificationsAlertsTab from "./components/NotificationsAlertsTab";
import SecurityAccessTab from "./components/SecurityAccessTab";
import type { SettingsTabId } from "./components/settingsNavItems";
import SettingsNav from "./components/SettingsNav";
import { INITIAL_SETTINGS } from "./data";

export default function TenantSettingsPage() {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [activeTab, setActiveTab] = useState<SettingsTabId>("general");

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Settings" />

      <div className="flex min-w-0 flex-col gap-[15px] lg:flex-row lg:items-start">
        <SettingsNav value={activeTab} onChange={setActiveTab} />

        {activeTab === "general" && (
          <GeneralSettingsTab
            value={settings.general}
            subscription={settings.subscription}
            onSave={(general) => setSettings((prev) => ({ ...prev, general }))}
            onViewBilling={() => setActiveTab("billing")}
          />
        )}

        {activeTab === "notifications" && (
          <NotificationsAlertsTab
            value={settings.notifications}
            onSave={(notifications) =>
              setSettings((prev) => ({ ...prev, notifications }))
            }
          />
        )}

        {activeTab === "security" && (
          <SecurityAccessTab
            value={settings.security}
            onSave={(security) =>
              setSettings((prev) => ({ ...prev, security }))
            }
          />
        )}

        {activeTab === "billing" && (
          <BillingInvoicesTab
            subscription={settings.subscription}
            invoices={settings.invoices}
          />
        )}
      </div>
    </div>
  );
}
