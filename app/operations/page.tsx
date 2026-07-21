import OperationsHeader from "@/components/operations/OperationsHeader";
import OperationsStats from "@/components/operations/OperationsStats";
import SubsidiaryHealthGrid from "@/components/operations/SubsidiaryHealthGrid";
import SlaComplianceChart from "@/components/operations/SlaComplianceChart";
import AutomationOpportunities from "@/components/operations/AutomationOpportunities";
import IncidentQueue from "@/components/operations/IncidentQueue";

export default function OperationsPage() {
  return (
    <div className="mx-auto max-w-[1400px]">
      <OperationsHeader />

      <div className="space-y-5">
        <OperationsStats />

        <SubsidiaryHealthGrid />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <SlaComplianceChart />
          </div>
          <AutomationOpportunities />
        </div>

        <IncidentQueue />
      </div>
    </div>
  );
}
