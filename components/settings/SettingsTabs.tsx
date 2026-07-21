"use client";

import clsx from "clsx";
import { User, Bell, Plug, ShieldCheck } from "lucide-react";

export type SettingsTabId = "profile" | "notifications" | "integrations" | "security";

interface SettingsTabsProps {
  active: SettingsTabId;
  onChange: (tab: SettingsTabId) => void;
}

const tabs: Array<{ id: SettingsTabId; label: string; icon: typeof User }> = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "security", label: "Security", icon: ShieldCheck },
];

export default function SettingsTabs({ active, onChange }: SettingsTabsProps) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-white/[0.07] bg-charcoal/40 p-2.5 shadow-glass">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={clsx(
              "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors duration-200",
              isActive ? "bg-gold/10 text-gold" : "text-ivory/55 hover:bg-white/[0.03] hover:text-ivory/85"
            )}
          >
            <Icon size={15} strokeWidth={1.75} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
