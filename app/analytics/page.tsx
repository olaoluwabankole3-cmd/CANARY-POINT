import AnalyticsHeader from "@/components/analytics/AnalyticsHeader";
import AnalyticsStats from "@/components/analytics/AnalyticsStats";
import RevenueBySubsidiaryChart from "@/components/analytics/RevenueBySubsidiaryChart";
import CustomerGrowthChart from "@/components/analytics/CustomerGrowthChart";
import SegmentBreakdownPanel from "@/components/analytics/SegmentBreakdownPanel";
import SubsidiaryLeaderboard from "@/components/analytics/SubsidiaryLeaderboard";
import TopAccountsPanel from "@/components/analytics/TopAccountsPanel";

export default function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-[1400px]">
      <AnalyticsHeader />

      <div className="space-y-5">
        <AnalyticsStats />

        <RevenueBySubsidiaryChart />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <CustomerGrowthChart />
          </div>
          <SegmentBreakdownPanel />
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <SubsidiaryLeaderboard />
          </div>
          <TopAccountsPanel />
        </div>
      </div>
    </div>
  );
}
