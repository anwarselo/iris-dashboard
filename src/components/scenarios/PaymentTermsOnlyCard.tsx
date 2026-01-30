import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface PaymentTermsOnlyCardProps {
  data?: {
    currentDays: number;
    targetDays: number;
    workingCapitalFreed: number;
    annualCarryingCostSaved: number;
    priceRecoveryForgone: number;
    supplierSavingsForgone: number;
    marginImpact: number;
  };
}

const defaultData = {
  currentDays: 82,
  targetDays: 45,
  workingCapitalFreed: 5250929,
  annualCarryingCostSaved: 420074,
  priceRecoveryForgone: 3626000,
  supplierSavingsForgone: 1500000,
  marginImpact: 0.8,
};

export function PaymentTermsOnlyCard({ data = defaultData }: PaymentTermsOnlyCardProps) {
  const daysImproved = data.currentDays - data.targetDays;
  const totalForgone = data.priceRecoveryForgone + data.supplierSavingsForgone;

  return (
    <Card glow="amber">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Payment Terms Only</CardHeader>
        <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full">
          Smallest Lever
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Focusing only on payment terms improvement recovers working capital but leaves the bulk
        of margin erosion unaddressed.
      </p>

      {/* Terms Improvement */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Payment Terms Change</h4>
        <div className="flex items-center gap-4">
          <div className="flex-1 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-center">
            <span className="text-sm text-slate-400">Current</span>
            <p className="text-3xl font-bold text-red-400">Net-{data.currentDays}</p>
          </div>
          <svg
            className="w-8 h-8 text-green-400 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
          <div className="flex-1 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
            <span className="text-sm text-slate-400">Target</span>
            <p className="text-3xl font-bold text-green-400">Net-{data.targetDays}</p>
          </div>
        </div>
        <p className="text-center text-sm text-slate-400 mt-2">
          {daysImproved} days improvement
        </p>
      </div>

      {/* What You Get */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Metric
            value={formatCurrency(data.workingCapitalFreed)}
            label="Working Capital Freed"
            size="md"
            color="green"
          />
          <p className="text-xs text-slate-400 mt-2">One-time cash release</p>
        </div>

        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Metric
            value={formatCurrency(data.annualCarryingCostSaved)}
            label="Annual Carrying Cost Saved"
            size="md"
            color="green"
          />
          <p className="text-xs text-slate-400 mt-2">At 8% cost of capital</p>
        </div>
      </div>

      {/* What You Leave Behind */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
        <h4 className="text-red-400 font-medium mb-3">What You Leave Behind</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-300">Price Recovery (7%)</span>
            <span className="text-red-400 font-medium">
              {formatCurrency(data.priceRecoveryForgone)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Supplier Savings</span>
            <span className="text-red-400 font-medium">
              {formatCurrency(data.supplierSavingsForgone)}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-red-500/30">
            <span className="text-red-400 font-medium">Total Forgone</span>
            <span className="text-red-400 font-bold">{formatCurrency(totalForgone)}</span>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="p-4 bg-slate-800/50 rounded-lg mb-4">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Recovery Comparison</h4>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-300">Payment Terms Only</span>
              <span className="text-amber-400">{formatCurrency(data.annualCarryingCostSaved)}</span>
            </div>
            <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{
                  width: `${(data.annualCarryingCostSaved / (data.annualCarryingCostSaved + totalForgone)) * 100}%`,
                }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-300">Full Recovery (All Levers)</span>
              <span className="text-green-400">
                {formatCurrency(data.annualCarryingCostSaved + totalForgone)}
              </span>
            </div>
            <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: "100%" }} />
            </div>
          </div>
        </div>
        <p className="text-sm text-slate-400 mt-3">
          Payment terms only captures{" "}
          <span className="text-amber-400 font-medium">
            {((data.annualCarryingCostSaved / (data.annualCarryingCostSaved + totalForgone)) * 100).toFixed(0)}%
          </span>{" "}
          of potential recovery
        </p>
      </div>

      {/* Margin Impact */}
      <div className="p-4 bg-slate-800/50 rounded-lg">
        <h4 className="text-sm font-medium text-slate-400 mb-2">Margin Impact</h4>
        <p className="text-slate-300">
          Payment terms improvement adds only{" "}
          <span className="text-amber-400 font-medium">+{data.marginImpact}pp</span> to margin.
          You need pricing and procurement action to meaningfully close the gap.
        </p>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-amber-400 font-medium">Key Insight:</span> Payment terms is the
          smallest lever. While it frees {formatCurrency(data.workingCapitalFreed)} in working
          capital, it only saves {formatCurrency(data.annualCarryingCostSaved)} annually — you
          need all three levers for meaningful recovery.
        </p>
      </div>
    </Card>
  );
}
