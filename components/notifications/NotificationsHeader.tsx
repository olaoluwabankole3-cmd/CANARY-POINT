"use client";

import { motion } from "framer-motion";
import { company } from "@/lib/mockData";

interface NotificationsHeaderProps {
  unreadCount: number;
  onMarkAllRead: () => void;
}

export default function NotificationsHeader({ unreadCount, onMarkAllRead }: NotificationsHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
    >
      <div>
        <p className="text-[12.5px] font-medium uppercase tracking-[0.12em] text-gold/70">
          {company.name}
        </p>
        <h1 className="mt-1.5 font-display text-[28px] font-bold tracking-tight text-ivory lg:text-[32px]">
          Notifications
        </h1>
        <p className="mt-1.5 text-[13.5px] text-ivory/45">
          {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
        </p>
      </div>
      {unreadCount > 0 && (
        <button
          onClick={onMarkAllRead}
          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-[12.5px] font-medium text-ivory/70 transition-colors duration-200 hover:border-gold/30 hover:text-ivory"
        >
          Mark all as read
        </button>
      )}
    </motion.div>
  );
}
