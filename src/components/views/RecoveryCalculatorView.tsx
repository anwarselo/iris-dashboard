import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency, formatPercent } from "../../lib/utils";

interface RecoveryCalculatorViewProps {
  session: {
    currentSubView?: string;
  };
  margin: {
    revenueAtRisk: number;
    currentMargin: number;
    historicalMargin: number;
    annualGap: number;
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

export function RecoveryCalculatorView({
  margin,
  interviewInputs,
  calculatedOutputs,
}: RecoveryCalculatorViewProps) {
  if (!margin || !interviewInputs || !calculatedOutputs) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Loading calculator data...</p>
      </div>
    );
  }

  const recoveryPercent = margin.annualGap > 0
    ? (calculatedOutputs.totalAnnualRecovery / margin.annualGap) * 100
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Recovery Calculator</h2>
        <p className="text-slate-400 mt-1">
          Real-time margin recovery projections based on interview inputs
        </p>
      </div>

      {/* Main Calculator Display */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left: Inputs */}
        <Card>
          <CardHeader>Interview Inputs</CardHeader>
          <div className="space-y-4">
            {/* Sales Inputs */}
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-sm font-medium text-blue-400 mb-3">Sales Manager</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">Price Recovery Target</span>
                  <span className="text-white font-bold">
                    {interviewInputs.priceRecoveryTarget ?? 0}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Payment Terms Target</span>
                  <span className="text-white font-bold">
                    {interviewInputs.paymentTermsTarget ?? 82} days
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Attrition Estimate</span>
                  <span className="text-amber-400 font-bold">
                    {interviewInputs.customerAttritionEstimate ?? 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* Procurement Inputs */}
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-sm font-medium text-green-400 mb-3">Procurement Manager</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">Supplier Discount</span>
                  <span className="text-white font-bold">
                    {interviewInputs.supplierDiscountAchievable ?? 0}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Volume to Switch</span>
                  <span className="text-white font-bold">
                    {interviewInputs.volumeToSwitch ?? 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Right: Outputs */}
        <Card glow="green">
          <CardHeader>Calculated Recovery</CardHeader>
          <div className="space-y-6">
            {/* Total Recovery */}
            <div className="text-center p-6 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="text-4xl font-bold text-green-400">
                {formatCurrency(calculatedOutputs.totalAnnualRecovery)}
              </div>
              <div className="text-sm text-slate-400 mt-2">Total Annual Recovery</div>
              <div className="text-xs text-green-300 mt-1">
                {recoveryPercent.toFixed(0)}% of annual gap recovered
              </div>
            </div>

            {/* Breakdown */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Price Recovery</span>
                <span className="text-blue-400 font-bold">
                  {formatCurrency(calculatedOutputs.priceRecoveryAed)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Supplier Savings</span>
                <span className="text-green-400 font-bold">
                  {formatCurrency(calculatedOutputs.supplierSavingsAed)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Payment Terms</span>
                <span className="text-purple-400 font-bold">
                  {formatCurrency(calculatedOutputs.termsImprovementAed)}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Margin Projection */}
      <Card>
        <CardHeader>Margin Projection</CardHeader>
        <div className="flex items-center justify-center gap-8 py-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-400">
              {formatPercent(margin.currentMargin)}
            </div>
            <div className="text-sm text-slate-400 mt-1">Current Margin</div>
          </div>

          <div className="flex items-center gap-4">
            <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>

          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">
              {formatPercent(calculatedOutputs.newMarginPercent)}
            </div>
            <div className="text-sm text-slate-400 mt-1">Projected Margin</div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center px-4 py-2 bg-slate-800 rounded-lg">
              <div className="text-xl font-bold text-iris-400">
                +{(calculatedOutputs.newMarginPercent - margin.currentMargin).toFixed(1)}pp
              </div>
              <div className="text-xs text-slate-400">Improvement</div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl font-bold text-slate-500">
              {formatPercent(margin.historicalMargin)}
            </div>
            <div className="text-sm text-slate-400 mt-1">Historical (Target)</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Current ({formatPercent(margin.currentMargin)})</span>
            <span>Target ({formatPercent(margin.historicalMargin)})</span>
          </div>
          <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-green-500 rounded-full transition-all duration-500"
              style={{
                width: `${(calculatedOutputs.newMarginPercent / margin.historicalMargin) * 100}%`,
              }}
            />
          </div>
        </div>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <Metric
            value={formatCurrency(calculatedOutputs.workingCapitalFreed)}
            label="Working Capital Freed"
            size="md"
          />
        </Card>
        <Card>
          <Metric
            value={calculatedOutputs.accountsLeaving.toFixed(1)}
            label="Accounts May Leave"
            color="amber"
            size="md"
          />
        </Card>
        <Card>
          <Metric
            value={formatCurrency(calculatedOutputs.revenueLost)}
            label="Revenue at Risk"
            color="red"
            size="md"
          />
        </Card>
        <Card>
          <Metric
            value={formatCurrency(margin.annualGap - calculatedOutputs.totalAnnualRecovery)}
            label="Remaining Gap"
            color={margin.annualGap - calculatedOutputs.totalAnnualRecovery > 0 ? "amber" : "green"}
            size="md"
          />
        </Card>
      </div>
    </div>
  );
}
