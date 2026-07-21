"use client";

import { ShieldCheck, Smartphone, Monitor, KeyRound } from "lucide-react";

export default function SecurityTab() {
  return (
    <div>
      <p className="font-display text-[15px] font-bold text-ivory">Security</p>
      <p className="mt-0.5 text-[12px] text-ivory/40">Authentication and active sessions</p>

      <div className="mt-4 rounded-xl border border-emerald/20 bg-emerald/[0.04] p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
            <ShieldCheck size={15} strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-[13px] font-medium text-ivory/90">Single Sign-On Active</p>
            <p className="text-[11.5px] text-ivory/45">Managed via Okta · Enforced for all Apex Sync Intelligence accounts</p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[10.5px] uppercase tracking-[0.08em] text-ivory/40">Active Sessions</p>
        <div className="mt-2 space-y-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-ivory/60">
              <Monitor size={14} strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium text-ivory/85">MacBook Pro · Lagos, NG</p>
              <p className="text-[11px] text-ivory/40">Current session · Chrome</p>
            </div>
            <span className="shrink-0 rounded-full border border-emerald/25 bg-emerald/10 px-2 py-0.5 text-[10px] font-semibold text-emerald">
              Active
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-ivory/60">
              <Smartphone size={14} strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium text-ivory/85">iPhone · Lagos, NG</p>
              <p className="text-[11px] text-ivory/40">Last active 2 hours ago</p>
            </div>
            <button className="shrink-0 text-[11px] font-medium text-crimson/80 hover:text-crimson">Revoke</button>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[10.5px] uppercase tracking-[0.08em] text-ivory/40">API Access</p>
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-ivory/60">
            <KeyRound size={14} strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-medium text-ivory/85">Personal Access Token</p>
            <p className="text-[11px] text-ivory/40">Last used 3 days ago · Expires in 60 days</p>
          </div>
          <button className="shrink-0 rounded-lg border border-white/[0.08] px-3 py-1.5 text-[11px] font-medium text-ivory/60 hover:text-ivory/90">
            Regenerate
          </button>
        </div>
      </div>
    </div>
  );
}
