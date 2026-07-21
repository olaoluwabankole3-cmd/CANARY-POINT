"use client";

import { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import SettingsHeader from "./SettingsHeader";
import SettingsTabs, { SettingsTabId } from "./SettingsTabs";
import ProfileTab from "./ProfileTab";
import NotificationPreferencesTab from "./NotificationPreferencesTab";
import IntegrationsTab from "./IntegrationsTab";
import SecurityTab from "./SecurityTab";

export default function SettingsWorkspace() {
  const [activeTab, setActiveTab] = useState<SettingsTabId>("profile");

  return (
    <div className="mx-auto max-w-[1000px]">
      <SettingsHeader />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr]">
        <SettingsTabs active={activeTab} onChange={setActiveTab} />
        <GlassCard className="p-5 lg:p-6" hover={false}>
          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "notifications" && <NotificationPreferencesTab />}
          {activeTab === "integrations" && <IntegrationsTab />}
          {activeTab === "security" && <SecurityTab />}
        </GlassCard>
      </div>
    </div>
  );
}
