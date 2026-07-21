"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Sparkles,
  Users,
  Cog,
  FileStack,
  BarChart3,
  Workflow,
  CalendarDays,
  Bell,
  BookOpenText,
  Settings,
} from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutGrid },
  { href: "/ai-workspace", label: "AI Workspace", icon: Sparkles },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/operations", label: "Operations", icon: Cog },
  { href: "/documents", label: "Documents", icon: FileStack },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/workflows", label: "Workflows", icon: Workflow },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/knowledge-hub", label: "Knowledge Hub", icon: BookOpenText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-[248px] shrink-0 flex-col border-r border-white/[0.06] bg-charcoal/60 px-4 py-6">
      <div className="flex items-center gap-2.5 px-2 pb-8">
        <div className="leading-tight">
          <Image
            src="https://lh3.googleusercontent.com/d/1LGTVFTbNaK8bvw9DCiUY2uRF2wrr89ge"
            alt="Canary Point Logo"
            width={150}
            height={36}
            className="object-contain shrink-0 mb-1"
            referrerPolicy="no-referrer"
            priority
          />
          <p className="text-[9px] uppercase tracking-[0.1em] text-ivory/40">
            by Apex Sync Intelligence
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors duration-300",
                active
                  ? "text-ivory"
                  : "text-ivory/50 hover:text-ivory/90"
              )}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-white/[0.05] border border-gold/20"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <Icon
                size={17}
                strokeWidth={1.75}
                className={clsx(
                  "relative z-10 transition-colors duration-300",
                  active ? "text-gold" : "text-ivory/40 group-hover:text-ivory/70"
                )}
              />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3.5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-ivory/35">
          Demo Environment
        </p>
        <p className="mt-1 font-display text-[13px] font-semibold text-ivory/80">
          Nova Financial Group
        </p>
      </div>
    </aside>
  );
}
