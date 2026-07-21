"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  AtSign,
  Workflow,
  Info,
  CheckCircle2,
  Trash2,
  ExternalLink,
  Reply,
  Check,
} from "lucide-react";
import clsx from "clsx";
import { NotificationItem, NotificationSeverity, NotificationType } from "@/lib/types";

interface NotificationFeedProps {
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const typeIcon: Record<NotificationType, typeof AlertTriangle> = {
  alert: AlertTriangle,
  mention: AtSign,
  workflow: Workflow,
  system: Info,
};

const severityStyle: Record<NotificationSeverity, string> = {
  critical: "text-crimson bg-crimson/10",
  warning: "text-amber bg-amber/10",
  info: "text-ivory/60 bg-white/[0.06]",
  success: "text-emerald bg-emerald/10",
};

const filters: Array<{ id: "all" | "unread" | NotificationType; label: string }> = [
  { id: "all", label: "All Signals" },
  { id: "unread", label: "Unread Only" },
  { id: "alert", label: "Alerts" },
  { id: "mention", label: "Mentions" },
  { id: "workflow", label: "Workflows" },
  { id: "system", label: "System Core" },
];

export default function NotificationFeed({ notifications, onMarkRead, onDismiss }: NotificationFeedProps) {
  const [filter, setFilter] = useState<"all" | "unread" | NotificationType>("all");
  const [acknowledgedMsg, setAcknowledgedMsg] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return notifications;
    if (filter === "unread") return notifications.filter((n) => !n.read);
    return notifications.filter((n) => n.type === filter);
  }, [notifications, filter]);

  const handleActionClick = (e: React.MouseEvent, id: string, title: string) => {
    e.stopPropagation(); // prevent mark as read or bubble actions
    setAcknowledgedMsg(`Executed response action for: "${title}"`);
    onMarkRead(id);
    setTimeout(() => setAcknowledgedMsg(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={clsx(
                "rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors duration-200",
                filter === f.id
                  ? "border-gold/40 bg-gold/10 text-gold"
                  : "border-white/[0.08] text-ivory/45 hover:text-ivory/70"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {acknowledgedMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 rounded-lg bg-emerald/10 border border-emerald/25 px-3 py-2 text-[12px] text-emerald"
          >
            <CheckCircle2 size={13} />
            {acknowledgedMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-10 text-center shadow-glass">
          <CheckCircle2 size={24} className="mx-auto text-emerald/60" />
          <p className="mt-3 text-[13px] text-ivory/45">Nothing here — you&apos;re all caught up.</p>
        </div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {filtered.map((n, i) => {
              const Icon = typeIcon[n.type];
              return (
                <motion.div
                  key={n.id}
                  layout
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -100, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={clsx(
                    "group relative flex flex-col rounded-xl border p-4 shadow-glass transition-colors duration-200",
                    n.read
                      ? "border-white/[0.06] bg-charcoal/30"
                      : "border-gold/15 bg-gold/[0.02]"
                  )}
                >
                  <div className="flex items-start gap-3.5">
                    <span className={clsx("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", severityStyle[n.severity])}>
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <p className={clsx("text-[13px] font-medium leading-snug", n.read ? "text-ivory/70" : "text-ivory/95")}>
                          {n.title}
                        </p>
                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          {!n.read && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onMarkRead(n.id);
                              }}
                              title="Mark as read"
                              className="p-1 rounded bg-white/[0.04] text-ivory/40 hover:text-gold hover:bg-gold/10 transition-colors"
                            >
                              <Check size={12} />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDismiss(n.id);
                            }}
                            title="Dismiss notification"
                            className="p-1 rounded bg-white/[0.04] text-ivory/40 hover:text-crimson hover:bg-crimson/10 transition-colors"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-ivory/50">{n.description}</p>
                      <p className="mt-1.5 text-[11px] text-ivory/35">
                        {n.source} · {n.time}
                      </p>

                      {/* Notification Action Buttons */}
                      <div className="mt-3.5 flex gap-2 border-t border-white/[0.04] pt-3">
                        {n.type === "alert" && (
                          <button
                            onClick={(e) => handleActionClick(e, n.id, n.title)}
                            className="flex items-center gap-1.5 rounded-lg bg-crimson/10 border border-crimson/20 px-2.5 py-1.5 text-[11px] font-medium text-crimson hover:bg-crimson/20 transition-colors"
                          >
                            <AlertTriangle size={11} />
                            Run Diagnostics
                          </button>
                        )}
                        {n.type === "mention" && (
                          <button
                            onClick={(e) => handleActionClick(e, n.id, n.title)}
                            className="flex items-center gap-1.5 rounded-lg bg-gold/10 border border-gold/20 px-2.5 py-1.5 text-[11px] font-medium text-gold hover:bg-gold/20 transition-colors"
                          >
                            <Reply size={11} />
                            Reply in Chat
                          </button>
                        )}
                        {n.type === "workflow" && (
                          <button
                            onClick={(e) => handleActionClick(e, n.id, n.title)}
                            className="flex items-center gap-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 px-2.5 py-1.5 text-[11px] font-medium text-blue-400 hover:bg-blue-500/20 transition-colors"
                          >
                            <Workflow size={11} />
                            Open Workflow Canvas
                          </button>
                        )}
                        {n.type === "system" && (
                          <button
                            onClick={(e) => handleActionClick(e, n.id, n.title)}
                            className="flex items-center gap-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1.5 text-[11px] font-medium text-ivory/70 hover:bg-white/[0.08] transition-colors"
                          >
                            <Info size={11} />
                            Acknowledge Schema
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onMarkRead(n.id);
                          }}
                          disabled={n.read}
                          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] text-ivory/30 hover:text-ivory/60 disabled:opacity-0 transition-all"
                        >
                          Mark Read
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
