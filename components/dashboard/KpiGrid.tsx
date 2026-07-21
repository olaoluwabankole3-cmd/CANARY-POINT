"use client";

import { useRole } from "@/components/layout/RoleContext";
import { kpis } from "@/lib/mockData";
import KpiCard from "./KpiCard";

export default function KpiGrid() {
  const { role } = useRole();
  const filtered = kpis.filter((k) => k.roles.includes(role));
  const items = (filtered.length >= 3 ? filtered : kpis).slice(0, 4);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((kpi, i) => (
        <KpiCard key={kpi.id} data={kpi} delay={0.05 * i} />
      ))}
    </div>
  );
}
