"use client";

import PageHeading from "@/components/shared/PageHeading";
import { useState } from "react";
import EmailSmsConfigTab from "./components/EmailSmsConfigTab";
import FaqTab from "./components/FaqTab";
import GeneralSettingsTab from "./components/GeneralSettingsTab";
import MaintenanceModeTab from "./components/MaintenanceModeTab";
import NotificationSettingsTab from "./components/NotificationSettingsTab";
import PrivacyPolicyTab from "./components/PrivacyPolicyTab";
import type { SettingsTabId } from "./components/settingsNavItems";
import SettingsNav from "./components/SettingsNav";
import SocialLinksTab from "./components/SocialLinksTab";
import { INITIAL_SETTINGS } from "./data";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [activeTab, setActiveTab] = useState<SettingsTabId>("general");

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="System Settings" />

      <div className="flex min-w-0 flex-col gap-[15px] lg:flex-row lg:items-start">
        <SettingsNav value={activeTab} onChange={setActiveTab} />

        {activeTab === "general" && (
          <GeneralSettingsTab
            value={settings.general}
            onSave={(general) => setSettings((prev) => ({ ...prev, general }))}
          />
        )}

        {activeTab === "notifications" && (
          <NotificationSettingsTab
            value={settings.notifications}
            onSave={(notifications) =>
              setSettings((prev) => ({ ...prev, notifications }))
            }
          />
        )}

        {activeTab === "email-sms" && (
          <EmailSmsConfigTab
            value={settings.emailSms}
            onSave={(emailSms) =>
              setSettings((prev) => ({ ...prev, emailSms }))
            }
          />
        )}

        {activeTab === "social-links" && (
          <SocialLinksTab
            value={settings.social}
            onSave={(social) => setSettings((prev) => ({ ...prev, social }))}
          />
        )}

        {activeTab === "faq" && (
          <FaqTab
            value={settings.faqs}
            onSave={(faqs) => setSettings((prev) => ({ ...prev, faqs }))}
          />
        )}

        {activeTab === "privacy-policy" && (
          <PrivacyPolicyTab
            html={settings.privacyPolicyHtml}
            updatedAt={settings.privacyPolicyUpdatedAt}
            onSave={(privacyPolicyHtml, privacyPolicyUpdatedAt) =>
              setSettings((prev) => ({
                ...prev,
                privacyPolicyHtml,
                privacyPolicyUpdatedAt,
              }))
            }
          />
        )}

        {activeTab === "maintenance" && (
          <MaintenanceModeTab
            value={settings.maintenance}
            onSave={(maintenance) =>
              setSettings((prev) => ({ ...prev, maintenance }))
            }
          />
        )}
      </div>
    </div>
  );
}
