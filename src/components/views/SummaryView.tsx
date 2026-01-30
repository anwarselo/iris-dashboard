import { Card, CardHeader, Metric, StatusBadge } from "../shared";
import { formatCurrency, formatPercent } from "../../lib/utils";

interface SummaryViewProps {
  session: {
    maintenanceDecision?: string;
    marginDecision?: string;
    meetingDate?: string;
    meetingTime?: string;
    meetingType?: string;
  };
  maintenance: {
    diagnosticCost: number;
    fullRepairCost: number;
    expectedEfficiencyAfterRepair: number;
    paybackMonths: number;
    threeYearROI: number;
  } | null;
  margin: {
    accountsAffected: number;
    revenueAtRisk: number;
    currentMargin: number;
    annualGap: number;
  } | null;
  calculatedOutputs: {
    totalAnnualRecovery: number;
    newMarginPercent: number;
  } | null;
}

export function SummaryView({
  session,
  maintenance,
  margin,
  calculatedOutputs,
}: SummaryViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <h2 className="text-3xl font-bold text-white">Workshop Summary</h2>
        <p className="text-slate-400 mt-2">
          Decisions made and next steps for Pacific Horizon Industrial Group
        </p>
      </div>

      {/* Decision Summary */}
      <div className="grid grid-cols-2 gap-6">
        {/* Maintenance Decision */}
        <Card glow={session.maintenanceDecision ? "green" : "amber"}>
          <div className="flex items-start justify-between mb-4">
            <CardHeader className="mb-0">Equipment Maintenance</CardHeader>
            <StatusBadge status={session.maintenanceDecision ? "green" : "amber"}>
              {session.maintenanceDecision ? "Decided" : "Pending"}
            </StatusBadge>
          </div>

          {session.maintenanceDecision && maintenance ? (
            <div className="space-y-4">
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="text-lg font-medium text-green-400 mb-2">
                  {session.maintenanceDecision === "approved"
                    ? "Diagnostic Approved"
                    : "Decision Deferred"}
                </div>
                <p className="text-sm text-slate-300">
                  SMS Group Field Service diagnostic visit scheduled
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-400">Diagnostic Cost</div>
                  <div className="text-lg font-bold text-white">
                    {formatCurrency(maintenance.diagnosticCost)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400">Expected Outcome</div>
                  <div className="text-lg font-bold text-green-400">
                    {formatPercent(maintenance.expectedEfficiencyAfterRepair)} efficiency
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400">Payback Period</div>
                  <div className="text-lg font-bold text-white">
                    {maintenance.paybackMonths} months
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400">3-Year ROI</div>
                  <div className="text-lg font-bold text-green-400">
                    {maintenance.threeYearROI}%
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              Awaiting CEO decision
            </div>
          )}
        </Card>

        {/* Margin Decision */}
        <Card glow={session.marginDecision ? "green" : "amber"}>
          <div className="flex items-start justify-between mb-4">
            <CardHeader className="mb-0">Margin Recovery</CardHeader>
            <StatusBadge status={session.marginDecision ? "green" : "amber"}>
              {session.marginDecision ? "Decided" : "Pending"}
            </StatusBadge>
          </div>

          {session.marginDecision && margin && calculatedOutputs ? (
            <div className="space-y-4">
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="text-lg font-medium text-green-400 mb-2">
                  Meeting Scheduled
                </div>
                <p className="text-sm text-slate-300">
                  {session.meetingType === "joint" ? "Joint" : "Separate"} meeting with
                  Sales and Procurement managers
                </p>
                {session.meetingDate && session.meetingTime && (
                  <p className="text-sm text-white mt-1">
                    {session.meetingDate} at {session.meetingTime}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-400">Accounts Affected</div>
                  <div className="text-lg font-bold text-white">
                    {margin.accountsAffected} accounts
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400">Revenue at Risk</div>
                  <div className="text-lg font-bold text-white">
                    {formatCurrency(margin.revenueAtRisk)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400">Projected Recovery</div>
                  <div className="text-lg font-bold text-green-400">
                    {formatCurrency(calculatedOutputs.totalAnnualRecovery)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400">New Margin</div>
                  <div className="text-lg font-bold text-green-400">
                    {formatPercent(calculatedOutputs.newMarginPercent)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              Awaiting CEO decision
            </div>
          )}
        </Card>
      </div>

      {/* Total Impact */}
      {maintenance && margin && calculatedOutputs && (
        <Card glow="green">
          <CardHeader>Combined Impact</CardHeader>
          <div className="grid grid-cols-4 gap-6">
            <Metric
              value={formatCurrency(
                calculatedOutputs.totalAnnualRecovery + (maintenance.threeYearROI / 100) * maintenance.fullRepairCost / 3
              )}
              label="Est. Annual Value Created"
              color="green"
              size="lg"
            />
            <Metric
              value="2"
              label="Major Decisions Made"
              size="lg"
            />
            <Metric
              value="2"
              label="Action Emails Sent"
              size="lg"
            />
            <Metric
              value="100%"
              label="Workshop Completion"
              color="green"
              size="lg"
            />
          </div>
        </Card>
      )}

      {/* Iris Sign-off */}
      <div className="text-center py-8">
        <div className="inline-flex items-center gap-4 px-8 py-4 bg-iris-600/20 border border-iris-500/30 rounded-xl">
          <div className="w-12 h-12 bg-iris-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">I</span>
          </div>
          <div className="text-left">
            <div className="text-white font-medium">Workshop Complete</div>
            <div className="text-sm text-iris-300">
              Thank you for your time today. I'll monitor progress and report back.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
