"use client";

import { useState } from "react";
import { notifications as initialNotifications } from "@/lib/mockData";
import { NotificationItem, NotificationSeverity, NotificationType } from "@/lib/types";
import { Bell, Sparkles, AlertCircle, RefreshCw, Trash2, CheckCircle2 } from "lucide-react";
import NotificationsHeader from "./NotificationsHeader";
import NotificationFeed from "./NotificationFeed";

export default function NotificationsWorkspace() {
  const [items, setItems] = useState<NotificationItem[]>(initialNotifications);
  const [simulationMsg, setSimulationMsg] = useState<string | null>(null);

  const unreadCount = items.filter((n) => !n.read).length;
  const criticalCount = items.filter((n) => !n.read && n.severity === "critical").length;

  const handleMarkRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDismiss = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  const handleSimulateEvent = (type: NotificationType, severity: NotificationSeverity, title: string, description: string, source: string) => {
    const newNotif: NotificationItem = {
      id: `sim-${Date.now()}`,
      type,
      severity,
      title,
      description,
      source,
      time: "Just now",
      read: false,
    };
    setItems((prev) => [newNotif, ...prev]);
    setSimulationMsg(`Event triggered: "${title}"`);
    setTimeout(() => setSimulationMsg(null), 3000);
  };

  return (
    <div className="mx-auto max-w-[840px] space-y-6">
      <NotificationsHeader unreadCount={unreadCount} onMarkAllRead={handleMarkAllRead} />

      {/* Stats Summary and Event Simulator Dashboard */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-4 shadow-glass">
          <p className="text-[10px] uppercase tracking-[0.1em] text-ivory/35">Unread Signals</p>
          <div className="mt-1 flex items-center gap-2">
            <Bell size={15} className={unreadCount > 0 ? "text-gold animate-bounce" : "text-ivory/30"} />
            <p className="text-[20px] font-bold text-ivory tracking-tight">{unreadCount}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-4 shadow-glass">
          <p className="text-[10px] uppercase tracking-[0.1em] text-ivory/35">Critical Alerts</p>
          <div className="mt-1 flex items-center gap-2">
            <AlertCircle size={15} className={criticalCount > 0 ? "text-crimson" : "text-ivory/30"} />
            <p className="text-[20px] font-bold text-ivory tracking-tight">{criticalCount}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-4 shadow-glass">
          <p className="text-[10px] uppercase tracking-[0.1em] text-ivory/35">Workspace Status</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
            <p className="text-[13.5px] font-medium text-emerald">Active Operations</p>
          </div>
        </div>
      </div>

      {/* Simulation Command Center */}
      <div className="rounded-2xl border border-gold/15 bg-gold/[0.02] p-4 shadow-glass">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-gold" />
            <p className="text-[12.5px] font-bold text-ivory">Live Signal Trigger Center</p>
          </div>
          {simulationMsg && (
            <p className="text-[11px] text-gold font-mono animate-pulse">{simulationMsg}</p>
          )}
        </div>
        <p className="mt-1 text-[11px] text-ivory/40">
          Simulate actual real-time enterprise occurrences. Click a trigger to inject live logs into the Canary Point OS feed below:
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() =>
              handleSimulateEvent(
                "alert",
                "critical",
                "Nova Capital Liquidity Alert",
                "Liquidity ratio dipped below 12.5% threshold for sub-account NC-901.",
                "Compliance Engine"
              )
            }
            className="rounded-lg border border-crimson/25 bg-crimson/[0.05] px-2.5 py-1.5 text-[11.5px] font-medium text-crimson hover:bg-crimson/10 transition-colors"
          >
            Trigger Liquidity Alert
          </button>
          <button
            onClick={() =>
              handleSimulateEvent(
                "mention",
                "warning",
                "Advisory Sponsor Departure",
                "Ola Adekunle mentioned you: 'Primary sponsor at Nova Bank departed. Churn risk elevated.'",
                "Relationship Workspace"
              )
            }
            className="rounded-lg border border-amber/25 bg-amber/[0.05] px-2.5 py-1.5 text-[11.5px] font-medium text-amber hover:bg-amber/10 transition-colors"
          >
            Trigger Sponsor Mention
          </button>
          <button
            onClick={() =>
              handleSimulateEvent(
                "workflow",
                "success",
                "Reconciliation Automation Complete",
                "Workflow 'SLA Overdue Escalation' completed successfully. 14 contracts synchronized.",
                "Workflow Engine"
              )
            }
            className="rounded-lg border border-emerald/25 bg-emerald/[0.05] px-2.5 py-1.5 text-[11.5px] font-medium text-emerald hover:bg-emerald/10 transition-colors"
          >
            Trigger Workflow Success
          </button>
          <button
            onClick={() =>
              handleSimulateEvent(
                "system",
                "info",
                "Compliance Rules Updated",
                "SEC Form 4 filing schemas updated to v4.5. Automatic validations active.",
                "System Core"
              )
            }
            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[11.5px] font-medium text-ivory/80 hover:bg-white/[0.06] transition-colors"
          >
            Trigger Schema Info
          </button>
        </div>
      </div>

      {/* Main Feed with Actions */}
      <NotificationFeed
        notifications={items}
        onMarkRead={handleMarkRead}
        onDismiss={handleDismiss}
      />
    </div>
  );
}
