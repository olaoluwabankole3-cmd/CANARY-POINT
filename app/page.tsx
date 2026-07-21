import DashboardHeader from "@/components/dashboard/DashboardHeader";
import ExecutiveSummary from "@/components/dashboard/ExecutiveSummary";
import KpiGrid from "@/components/dashboard/KpiGrid";
import RevenueChart from "@/components/dashboard/RevenueChart";
import PortfolioBreakdown from "@/components/dashboard/PortfolioBreakdown";
import RecentActivity from "@/components/dashboard/RecentActivity";
import QuickActions from "@/components/dashboard/QuickActions";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1400px]">
      <DashboardHeader />

      <div className="space-y-5">
        <ExecutiveSummary />

        <KpiGrid />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <RevenueChart />
          </div>
          <PortfolioBreakdown />
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <RecentActivity />
          </div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
