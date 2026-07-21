"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import GlassCard from "@/components/ui/GlassCard";
import { portfolioBreakdown } from "@/lib/mockData";

const total = portfolioBreakdown.reduce((s, d) => s + d.value, 0);

export default function PortfolioBreakdown() {
  return (
    <GlassCard delay={0.15} className="p-5 lg:p-6">
      <p className="font-display text-[15px] font-bold text-ivory">Portfolio by Subsidiary</p>
      <p className="mt-0.5 text-[12px] text-ivory/40">Assets under management, $M</p>

      <div className="relative mt-2 h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={portfolioBreakdown}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={80}
              paddingAngle={3}
              stroke="none"
              isAnimationActive
              animationDuration={1200}
            >
              {portfolioBreakdown.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="font-display text-[20px] font-bold text-ivory">${total.toLocaleString()}M</p>
          <p className="text-[11px] text-ivory/40">Total AUM</p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {portfolioBreakdown.map((d) => (
          <div key={d.name} className="flex items-center justify-between text-[12.5px]">
            <span className="flex items-center gap-2 text-ivory/65">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
              {d.name}
            </span>
            <span className="font-mono text-ivory/85">${d.value}M</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
