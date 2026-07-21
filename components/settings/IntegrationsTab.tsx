"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import clsx from "clsx";
import { integrations as initialIntegrations } from "@/lib/mockData";

export default function IntegrationsTab() {
  const [integrations, setIntegrations] = useState(initialIntegrations);

  const toggle = (id: string) => {
    setIntegrations((prev) => prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i)));
  };

  return (
    <div>
      <p className="font-display text-[15px] font-bold text-ivory">Integrations</p>
      <p className="mt-0.5 text-[12px] text-ivory/40">Connect Canary Point OS to the rest of your stack</p>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[13px] font-medium text-ivory/90">{integration.name}</p>
                <span className="rounded-full border border-white/[0.08] px-1.5 py-0.5 text-[9.5px] text-ivory/40">
                  {integration.category}
                </span>
              </div>
              <p className="mt-1 text-[11.5px] leading-relaxed text-ivory/45">{integration.description}</p>
            </div>
            <button
              onClick={() => toggle(integration.id)}
              className={clsx(
                "flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors duration-200",
                integration.connected
                  ? "border-emerald/25 bg-emerald/10 text-emerald"
                  : "border-white/[0.08] bg-white/[0.03] text-ivory/50 hover:text-ivory/80"
              )}
            >
              {integration.connected && <Check size={11} />}
              {integration.connected ? "Connected" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
