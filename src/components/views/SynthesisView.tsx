import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency, formatPercent } from "../../lib/utils";

interface SynthesisViewProps {
  session: {
    currentSubView?: string;
  };
  interviewInputs: {
    priceRecoveryTarget?: number;
    paymentTermsTarget?: number;
    customerAttritionEstimate?: number;
    supplierDiscountAchievable?: number;
    volumeToSwitch?: number;
    transitionTimelineWeeks?: number;
    salesNotes?: string;
    procurementNotes?: string;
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

export function SynthesisView({
  session,
  interviewInputs,
  calculatedOutputs,
}: SynthesisViewProps) {
  const subView = session.currentSubView || "combined";

  if (!interviewInputs || !calculatedOutputs) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Loading synthesis data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Interview Synthesis</h2>
        <p className="text-slate-400 mt-1">
          Combined insights from Sales and Procurement interviews
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card glow="green">
          <Metric
            value={formatCurrency(calculatedOutputs.totalAnnualRecovery)}
            label="Total Annual Recovery"
            color="green"
            size="md"
          />
        </Card>
        <Card>
          <Metric
            value={formatPercent(calculatedOutputs.newMarginPercent)}
            label="Projected New Margin"
            color={calculatedOutputs.newMarginPercent > 10 ? "green" : "amber"}
            size="md"
          />
        </Card>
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
            label="Est. Accounts at Risk"
            color="amber"
            size="md"
          />
        </Card>
      </div>

      {/* Interview Inputs */}
      <div className="grid grid-cols-2 gap-6">
        {/* Sales Inputs */}
        {(subView === "sales" || subView === "combined") && (
          <Card>
            <CardHeader>Sales Manager Inputs</CardHeader>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-300">Price Recovery Target</span>
                <span className="text-white font-bold text-lg">
                  {interviewInputs.priceRecoveryTarget ?? "--"}%
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-300">Payment Terms Target</span>
                <span className="text-white font-bold text-lg">
                  {interviewInputs.paymentTermsTarget ?? "--"} days
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-300">Customer Attrition Estimate</span>
                <span className="text-amber-400 font-bold text-lg">
                  {interviewInputs.customerAttritionEstimate ?? "--"}%
                </span>
              </div>

              {/* Calculated Impact */}
              <div className="mt-4 pt-4 border-t border-slate-700">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Calculated Impact</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Price Recovery</span>
                    <span className="text-green-400 font-medium">
                      {formatCurrency(calculatedOutputs.priceRecoveryAed)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Terms Improvement</span>
                    <span className="text-green-400 font-medium">
                      {formatCurrency(calculatedOutputs.termsImprovementAed)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Procurement Inputs */}
        {(subView === "procurement" || subView === "combined") && (
          <Card>
            <CardHeader>Procurement Manager Inputs</CardHeader>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-300">Supplier Discount Achievable</span>
                <span className="text-white font-bold text-lg">
                  {interviewInputs.supplierDiscountAchievable ?? "--"}%
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-300">Volume to Switch</span>
                <span className="text-white font-bold text-lg">
                  {interviewInputs.volumeToSwitch ?? "--"}%
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-300">Transition Timeline</span>
                <span className="text-white font-bold text-lg">
                  {interviewInputs.transitionTimelineWeeks ?? "--"} weeks
                </span>
              </div>

              {/* Calculated Impact */}
              <div className="mt-4 pt-4 border-t border-slate-700">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Calculated Impact</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Supplier Savings</span>
                    <span className="text-green-400 font-medium">
                      {formatCurrency(calculatedOutputs.supplierSavingsAed)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Recovery Breakdown */}
      <Card>
        <CardHeader>Recovery Breakdown</CardHeader>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">
              {formatCurrency(calculatedOutputs.priceRecoveryAed)}
            </div>
            <div className="text-sm text-slate-400 mt-1">From Price Recovery</div>
            <div className="text-xs text-slate-500 mt-2">
              {interviewInputs.priceRecoveryTarget ?? 0}% increase on AED 51.8M revenue
            </div>
          </div>
          <div className="text-center p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="text-2xl font-bold text-green-400">
              {formatCurrency(calculatedOutputs.supplierSavingsAed)}
            </div>
            <div className="text-sm text-slate-400 mt-1">From Supplier Savings</div>
            <div className="text-xs text-slate-500 mt-2">
              {interviewInputs.supplierDiscountAchievable ?? 0}% discount on {interviewInputs.volumeToSwitch ?? 0}% volume
            </div>
          </div>
          <div className="text-center p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <div className="text-2xl font-bold text-purple-400">
              {formatCurrency(calculatedOutputs.termsImprovementAed)}
            </div>
            <div className="text-sm text-slate-400 mt-1">From Payment Terms</div>
            <div className="text-xs text-slate-500 mt-2">
              Reducing from 82 to {interviewInputs.paymentTermsTarget ?? 82} days
            </div>
          </div>
        </div>
      </Card>

      {/* Risk Summary */}
      {calculatedOutputs.accountsLeaving > 0 && (
        <Card glow="amber">
          <CardHeader>Risk Summary</CardHeader>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <Metric
                value={calculatedOutputs.accountsLeaving.toFixed(1)}
                label="Accounts May Leave"
                color="amber"
                size="md"
              />
            </div>
            <div>
              <Metric
                value={formatCurrency(calculatedOutputs.revenueLost)}
                label="Revenue at Risk"
                color="red"
                size="md"
              />
            </div>
            <div>
              <Metric
                value={formatCurrency(calculatedOutputs.marginLost)}
                label="Margin Lost (at 6%)"
                color="red"
                size="md"
              />
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-4">
            However, replacing these 6% margin accounts with standard 28% margin accounts
            would yield a net gain of 22 percentage points on that revenue.
          </p>
        </Card>
      )}
    </div>
  );
}
