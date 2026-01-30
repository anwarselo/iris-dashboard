import { Card, CardHeader, Metric, StatusBadge } from "../shared";
import { formatCurrency, formatPercent } from "../../lib/utils";
import { MarginTrendChart } from "../charts/MarginTrendChart";
import { CustomerHeatmap } from "../charts/CustomerHeatmap";
import { InterviewRequestCard } from "./InterviewRequestCard";
import { DecisionConfirmationCard } from "./DecisionConfirmationCard";
import { ActionTimelineCard } from "./ActionTimelineCard";
import {
  NoPriceRecoveryCard,
  NoSupplierSavingsCard,
  CustomersLeaveCard,
  PriceTargetCard,
  PaymentTermsOnlyCard,
  DoNothingMarginCard,
} from "../scenarios";
import { MarginComparisonView, ScenarioGraphView } from "../comparisons";

interface MarginViewProps {
  session: {
    currentSubView?: string;
    marginStatus: string;
  };
  margin: {
    accountsAffected: number;
    revenueAtRisk: number;
    totalRevenue: number;
    revenuePercentage: number;
    currentMargin: number;
    historicalMargin: number;
    annualGap: number;
    priceErosionPercent: number;
    supplierCostIncreasePercent: number;
    currentPaymentDays: number;
    historicalPaymentDays: number;
    priceErosionImpact: number;
    supplierCostImpact: number;
    paymentTermsImpact: number;
    customerAccounts: Array<{ name: string; revenue: number; margin: number }>;
    marginHistory: Array<{
      year: number;
      revenue: number;
      margin: number;
      grossProfit: number;
    }>;
    activeWhatIf?: string;
    whatIfResults?: {
      scenarioName: string;
      totalRecovery: number;
      newMargin: number;
      details?: Record<string, unknown>;
    };
  } | null;
  interviewInputs: {
    priceRecoveryTarget?: number;
    paymentTermsTarget?: number;
    customerAttritionEstimate?: number;
    supplierDiscountAchievable?: number;
    volumeToSwitch?: number;
  } | null;
  calculatedOutputs: {
    priceRecoveryAed: number;
    termsImprovementAed: number;
    supplierSavingsAed: number;
    totalAnnualRecovery: number;
    newMarginPercent: number;
    accountsLeaving: number;
    revenueLost: number;
    marginLost: number;
    workingCapitalFreed: number;
  } | null;
}

export function MarginView({
  session,
  margin,
  calculatedOutputs,
}: MarginViewProps) {
  if (!margin) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Loading margin data...</p>
      </div>
    );
  }

  const subView = session.currentSubView;
  const status = session.marginStatus as "amber" | "red" | "blue" | "green";

  // Full-screen subViews that replace all content
  const fullScreenViews = [
    "interview_request",
    "scenario_no_price",
    "scenario_no_supplier",
    "scenario_customers_leave",
    "scenario_price_target",
    "scenario_aggressive_price",
    "scenario_terms_only",
    "scenario_do_nothing",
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
        {subView === "interview_request" && <InterviewRequestCard />}
        {subView === "scenario_no_price" && <NoPriceRecoveryCard />}
        {subView === "scenario_no_supplier" && <NoSupplierSavingsCard />}
        {subView === "scenario_customers_leave" && <CustomersLeaveCard />}
        {subView === "scenario_price_target" && <PriceTargetCard />}
        {subView === "scenario_aggressive_price" && <PriceTargetCard initialTarget={10} />}
        {subView === "scenario_terms_only" && <PaymentTermsOnlyCard />}
        {subView === "scenario_do_nothing" && <DoNothingMarginCard />}
        {subView === "comparison" && <MarginComparisonView />}
        {subView === "graph" && <ScenarioGraphView type="margin" />}
        {subView === "timeline" && <ActionTimelineCard type="margin" />}
        {subView === "decision_confirmed" && (
          <DecisionConfirmationCard
            decisionType="margin"
            decision="Manager Meeting Approved"
            details={{
              action: "Scheduling joint meeting with Sales and Procurement managers",
              recipients: ["Sales Manager", "Procurement Manager"],
              nextSteps: [
                "Email invitations sent to both managers",
                "Meeting scheduled for this week",
                "CEO armed with full interview context",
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
          <h2 className="text-2xl font-bold text-white">Margin Performance Analysis</h2>
          <p className="text-slate-400 mt-1">
            {margin.accountsAffected} accounts representing {margin.revenuePercentage}% of revenue
          </p>
        </div>
        <StatusBadge status={status}>
          {status === "amber"
            ? "Below Target"
            : status === "red"
              ? "Critical"
              : status === "green"
                ? "On Track"
                : "Under Review"}
        </StatusBadge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <Card glow={status}>
          <Metric
            value={formatPercent(margin.currentMargin)}
            label="Current Margin"
            color="red"
            size="lg"
          />
          <div className="text-sm text-slate-500 mt-2">
            Historical: {formatPercent(margin.historicalMargin)}
          </div>
        </Card>

        <Card>
          <Metric
            value={formatCurrency(margin.revenueAtRisk)}
            label="Revenue at Risk"
            size="md"
          />
          <div className="text-sm text-slate-500 mt-2">
            {margin.accountsAffected} accounts
          </div>
        </Card>

        <Card>
          <Metric
            value={formatCurrency(margin.annualGap)}
            label="Annual Profit Gap"
            color="red"
            size="md"
          />
        </Card>

        <Card>
          <Metric
            value={`${margin.currentPaymentDays} days`}
            label="Payment Terms"
            color="amber"
            size="md"
          />
          <div className="text-sm text-slate-500 mt-2">
            Historical: {margin.historicalPaymentDays} days
          </div>
        </Card>
      </div>

      {/* Revenue vs Margin Chart */}
      {(subView === "revenue_margin_chart" || !subView) && (
        <Card>
          <CardHeader>Revenue vs Margin Trend (2021-2025)</CardHeader>
          <div className="h-64">
            <MarginTrendChart data={margin.marginHistory} />
          </div>
        </Card>
      )}

      {/* Customer Heatmap */}
      {subView === "customer_heatmap" && (
        <Card>
          <CardHeader>Customer Account Margins</CardHeader>
          <CustomerHeatmap accounts={margin.customerAccounts} />
        </Card>
      )}

      {/* Erosion Breakdown */}
      {subView === "erosion_breakdown" && (
        <Card>
          <CardHeader>Margin Erosion Breakdown</CardHeader>
          <div className="grid grid-cols-3 gap-6">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="text-sm text-slate-400 mb-2">Price Erosion</div>
              <div className="text-2xl font-bold text-red-400">
                -{margin.priceErosionPercent}%
              </div>
              <div className="text-sm text-slate-500 mt-1">
                {formatCurrency(margin.priceErosionImpact)} annual impact
              </div>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="text-sm text-slate-400 mb-2">Supplier Cost Increase</div>
              <div className="text-2xl font-bold text-red-400">
                +{margin.supplierCostIncreasePercent}%
              </div>
              <div className="text-sm text-slate-500 mt-1">
                {formatCurrency(margin.supplierCostImpact)} annual impact
              </div>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="text-sm text-slate-400 mb-2">Extended Payment Terms</div>
              <div className="text-2xl font-bold text-amber-400">
                +{margin.currentPaymentDays - margin.historicalPaymentDays} days
              </div>
              <div className="text-sm text-slate-500 mt-1">
                {formatCurrency(margin.paymentTermsImpact)} carrying cost
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* What-If Results */}
      {margin.activeWhatIf && margin.whatIfResults && (
        <Card glow="blue">
          <CardHeader>What-If Scenario: {margin.whatIfResults.scenarioName}</CardHeader>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <Metric
                value={formatCurrency(margin.whatIfResults.totalRecovery)}
                label="Total Recovery"
                size="md"
                color="green"
              />
            </div>
            <div>
              <Metric
                value={formatPercent(margin.whatIfResults.newMargin)}
                label="New Margin"
                size="md"
                color={margin.whatIfResults.newMargin > margin.currentMargin ? "green" : "amber"}
              />
            </div>
            <div>
              <Metric
                value={`+${(margin.whatIfResults.newMargin - margin.currentMargin).toFixed(1)}pp`}
                label="Margin Improvement"
                size="md"
                color="green"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Calculated Recovery (if available) */}
      {calculatedOutputs && calculatedOutputs.totalAnnualRecovery > 0 && (
        <Card glow="green">
          <CardHeader>Recovery Projection</CardHeader>
          <div className="grid grid-cols-4 gap-6">
            <Metric
              value={formatCurrency(calculatedOutputs.totalAnnualRecovery)}
              label="Total Annual Recovery"
              size="md"
              color="green"
            />
            <Metric
              value={formatPercent(calculatedOutputs.newMarginPercent)}
              label="Projected Margin"
              size="md"
              color="green"
            />
            <Metric
              value={formatCurrency(calculatedOutputs.workingCapitalFreed)}
              label="Working Capital Freed"
              size="md"
            />
            <Metric
              value={calculatedOutputs.accountsLeaving.toFixed(1)}
              label="Est. Accounts at Risk"
              size="md"
              color="amber"
            />
          </div>
        </Card>
      )}
    </div>
  );
}
