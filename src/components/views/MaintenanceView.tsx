import { Card, CardHeader, Metric, StatusBadge } from "../shared";
import { formatCurrency, formatPercent } from "../../lib/utils";
import { EfficiencyTrendChart } from "../charts/EfficiencyTrendChart";
import { AssetCard } from "./AssetCard";
import { MaintenanceHistoryCard } from "./MaintenanceHistoryCard";
import { TurkishCaseCard } from "./TurkishCaseCard";
import { DecisionConfirmationCard } from "./DecisionConfirmationCard";
import { ActionTimelineCard } from "./ActionTimelineCard";
import {
  DiagnosticOnlyCard,
  FullRepairCard,
  SkipDiagnosticCard,
  DelayCard,
  DoNothingMaintenanceCard,
  NewMachineCard,
  OutsourceCard,
  ShutdownCard,
} from "../scenarios";
import { MaintenanceComparisonView, ScenarioGraphView } from "../comparisons";

interface MaintenanceViewProps {
  session: {
    currentSubView?: string;
    maintenanceStatus: string;
  };
  maintenance: {
    machineId: string;
    machineName: string;
    location: string;
    currentEfficiency: number;
    ratedEfficiency: number;
    currentOutput: number;
    ratedOutput: number;
    revenueFromPress: number;
    revenuePercentage: number;
    annualLoss: number;
    monthlyLoss: number;
    diagnosticCost: number;
    fullRepairCost: number;
    expectedEfficiencyAfterRepair: number;
    paybackMonths: number;
    threeYearROI: number;
    confidencePercent: number;
    catastrophicFailureRisk: number;
    efficiencyHistory: Array<{ year: number; efficiency: number }>;
    activeWhatIf?: string;
    whatIfResults?: {
      scenarioName: string;
      totalCost: number;
      annualImpact: number;
      recommendation: string;
      details?: Record<string, unknown>;
    };
  } | null;
}

export function MaintenanceView({ session, maintenance }: MaintenanceViewProps) {
  if (!maintenance) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Loading maintenance data...</p>
      </div>
    );
  }

  const subView = session.currentSubView;
  const status = session.maintenanceStatus as "amber" | "red" | "blue" | "green";

  // Full-screen subViews that replace all content
  const fullScreenViews = [
    "asset_card",
    "history",
    "turkish_case",
    "scenario_diagnostic",
    "scenario_full_repair",
    "scenario_skip_diagnostic",
    "scenario_delay_3",
    "scenario_delay_6",
    "scenario_do_nothing",
    "scenario_new_machine",
    "scenario_outsource",
    "scenario_shutdown",
    "comparison",
    "graph",
    "timeline",
    "decision_confirmed",
  ];

  const isFullScreenView = subView && fullScreenViews.includes(subView);

  // Render full-screen views
  if (isFullScreenView) {
    return (
      <div className="space-y-6">
        {subView === "asset_card" && <AssetCard />}
        {subView === "history" && <MaintenanceHistoryCard />}
        {subView === "turkish_case" && <TurkishCaseCard />}
        {subView === "scenario_diagnostic" && <DiagnosticOnlyCard />}
        {subView === "scenario_full_repair" && <FullRepairCard />}
        {subView === "scenario_skip_diagnostic" && <SkipDiagnosticCard />}
        {subView === "scenario_delay_3" && <DelayCard months={3} />}
        {subView === "scenario_delay_6" && <DelayCard months={6} />}
        {subView === "scenario_do_nothing" && <DoNothingMaintenanceCard />}
        {subView === "scenario_new_machine" && <NewMachineCard />}
        {subView === "scenario_outsource" && <OutsourceCard />}
        {subView === "scenario_shutdown" && <ShutdownCard />}
        {subView === "comparison" && <MaintenanceComparisonView />}
        {subView === "graph" && <ScenarioGraphView type="maintenance" />}
        {subView === "timeline" && <ActionTimelineCard type="maintenance" />}
        {subView === "decision_confirmed" && (
          <DecisionConfirmationCard
            decisionType="maintenance"
            decision="Diagnostic Approved"
            details={{
              amount: 26000,
              action: "Preparing email to Operations Manager",
              nextSteps: [
                "Email sent to Operations Manager with pre-approved budget",
                "Operations Manager coordinates with SMS Group Field Service",
                "Diagnostic visit scheduled within 2-3 weeks",
              ],
            }}
          />
        )}
      </div>
    );
  }

  // Default view with metrics
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{maintenance.machineName}</h2>
          <p className="text-slate-400 mt-1">
            {maintenance.machineId} — {maintenance.location}
          </p>
        </div>
        <StatusBadge status={status}>
          {status === "amber"
            ? "Needs Attention"
            : status === "blue"
              ? "Diagnostic Requested"
              : status === "green"
                ? "Resolved"
                : "Critical"}
        </StatusBadge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <Card glow={status}>
          <Metric
            value={formatPercent(maintenance.currentEfficiency)}
            label="Current Efficiency"
            color={maintenance.currentEfficiency < 85 ? "amber" : "default"}
            size="lg"
          />
          <div className="text-sm text-slate-500 mt-2">
            Rated: {formatPercent(maintenance.ratedEfficiency)}
          </div>
        </Card>

        <Card>
          <Metric
            value={`${maintenance.currentOutput} kg/hr`}
            label="Current Output"
            size="md"
          />
          <div className="text-sm text-slate-500 mt-2">
            Rated: {maintenance.ratedOutput} kg/hr
          </div>
        </Card>

        <Card>
          <Metric
            value={formatCurrency(maintenance.annualLoss)}
            label="Annual Revenue Loss"
            color="red"
            size="md"
          />
          <div className="text-sm text-slate-500 mt-2">
            {formatCurrency(maintenance.monthlyLoss)}/month
          </div>
        </Card>

        <Card>
          <Metric
            value={`${maintenance.catastrophicFailureRisk}%`}
            label="Failure Risk (12 mo)"
            color="amber"
            size="md"
          />
        </Card>
      </div>

      {/* Efficiency Trend Chart */}
      {(subView === "efficiency_trend" || !subView) && (
        <Card>
          <CardHeader>Efficiency Trend (2017-2026)</CardHeader>
          <div className="h-64">
            <EfficiencyTrendChart data={maintenance.efficiencyHistory} />
          </div>
        </Card>
      )}

      {/* Repair Analysis */}
      {subView === "roi" && (
        <Card>
          <CardHeader>Repair Analysis</CardHeader>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">Cost Breakdown</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-300">Diagnostic</span>
                  <span className="text-white font-medium">
                    {formatCurrency(maintenance.diagnosticCost)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Full Repair</span>
                  <span className="text-white font-medium">
                    {formatCurrency(maintenance.fullRepairCost)}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">Expected Outcome</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-300">Post-Repair Efficiency</span>
                  <span className="text-green-400 font-medium">
                    {formatPercent(maintenance.expectedEfficiencyAfterRepair)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Confidence</span>
                  <span className="text-white font-medium">
                    {maintenance.confidencePercent}%
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">ROI</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-300">Payback Period</span>
                  <span className="text-white font-medium">
                    {maintenance.paybackMonths} months
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">3-Year ROI</span>
                  <span className="text-green-400 font-medium">
                    {maintenance.threeYearROI}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* What-If Results */}
      {maintenance.activeWhatIf && maintenance.whatIfResults && (
        <Card glow="blue">
          <CardHeader>What-If Scenario: {maintenance.whatIfResults.scenarioName}</CardHeader>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <Metric
                value={formatCurrency(maintenance.whatIfResults.totalCost)}
                label="Total Cost"
                size="md"
              />
            </div>
            <div>
              <Metric
                value={formatCurrency(maintenance.whatIfResults.annualImpact)}
                label="Annual Impact"
                size="md"
                color={maintenance.whatIfResults.annualImpact < 0 ? "red" : "green"}
              />
            </div>
            <div className="col-span-1">
              <p className="text-sm text-slate-400 mb-2">Recommendation</p>
              <p className="text-white">{maintenance.whatIfResults.recommendation}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Revenue Context */}
      <Card>
        <CardHeader>Revenue Context</CardHeader>
        <div className="flex items-center gap-8">
          <Metric
            value={formatCurrency(maintenance.revenueFromPress)}
            label="Revenue from This Press"
            size="md"
          />
          <div className="h-12 w-px bg-slate-700" />
          <Metric
            value={`${maintenance.revenuePercentage}%`}
            label="of Total Company Revenue"
            size="md"
          />
        </div>
      </Card>
    </div>
  );
}
