"use client";

import { useState } from "react";
import ToggleSwitch from "./ToggleSwitch";
import { CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialPrefs = [
  { id: "critical-alerts", label: "Critical Alerts", description: "SLA breaches, reconciliation failures, security events", checked: true },
  { id: "account-risk", label: "Account Risk Signals", description: "Churn risk, usage decline, sponsor changes", checked: true },
  { id: "mentions", label: "Mentions", description: "When a teammate mentions you in a note or task", checked: true },
  { id: "workflow-runs", label: "Workflow Run Summaries", description: "Weekly digest of automation performance", checked: false },
  { id: "product-updates", label: "Product Updates", description: "New Canary Point OS features and improvements", checked: false },
  { id: "digest", label: "Daily Digest Email", description: "A morning summary of what happened overnight", checked: true },
];

export default function NotificationPreferencesTab() {
  const [prefs, setPrefs] = useState(initialPrefs);
  const [saved, setSaved] = useState(false);

  const toggle = (id: string) => {
    setPrefs((prev) => prev.map((p) => (p.id === id ? { ...p, checked: !p.checked } : p)));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <p className="font-display text-[15px] font-bold text-ivory">Notification Preferences</p>
      <p className="mt-0.5 text-[12px] text-ivory/40">Choose what you want to be notified about</p>

      <AnimatePresence>
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-center gap-2 rounded-lg bg-emerald/10 border border-emerald/25 px-3 py-2 text-[12px] text-emerald"
          >
            <CheckCircle2 size={13} />
            Preferences updated successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 divide-y divide-white/[0.06]">
        {prefs.map((p) => (
          <ToggleSwitch key={p.id} checked={p.checked} onChange={() => toggle(p.id)} label={p.label} description={p.description} />
        ))}
      </div>

      <button
        onClick={handleSave}
        className="mt-6 rounded-lg bg-gold-gradient px-4 py-2.5 text-[12.5px] font-semibold text-matte transition-shadow duration-200 hover:shadow-gold-glow"
      >
        Save Preferences
      </button>
    </div>
  );
}
