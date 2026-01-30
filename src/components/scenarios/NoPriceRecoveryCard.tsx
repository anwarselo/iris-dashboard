import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface NoPriceRecoveryCardProps {
  data?: {
    priceRecoveryLost: number;
    paymentTermsSavings: number;
    supplierSavings: number;
    totalWithoutPrice: number;
    fullRecoveryPotential: number;
    currentMargin: number;
    newMargin: number;
    targetMargin: number;
  };
}

const defaultData = {
  priceRecoveryLost: 3626000,
  paymentTermsSavings: 420074,
  supplierSavings: 1500000,
  totalWithoutPrice: 1920074,
  fullRecoveryPotential: 5546074,
  currentMargin: 6,
  newMargin: 9.7,
  targetMargin: 14,
};

export function NoPriceRecoveryCard({ data = defaultData }: NoPriceRecoveryCardProps) {
  const gapToTarget = data.targetMargin - data.newMargin;

  return (
    <Card glow="amber">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>No Price Recovery</CardHeader>
        <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full">
          Partial Solution
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Without price recovery, we're left with payment terms and supplier savings only. This
        leaves significant margin on the table.
      </p>

      {/* Recovery Breakdown */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Recovery Breakdown</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-red-500/10 border border-red-500/20 rounded">
            <span className="text-slate-300">Price Recovery</span>
            <div className="flex items-center gap-2">
              <span className="text-red-400 font-medium line-through">
                {formatCurrency(data.priceRecoveryLost)}
              </span>
              <span className="text-red-400">AED 0</span>
            </div>
          </div>
          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded">
            <span className="text-slate-300">Payment Terms Savings</span>
            <span className="text-green-400 font-medium">
              {formatCurrency(data.paymentTermsSavings)}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded">
            <span className="text-slate-300">Supplier Savings</span>
            <span className="text-green-400 font-medium">
              {formatCurrency(data.supplierSavings)}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-amber-500/10 border border-amber-500/20 rounded mt-2">
            <span className="text-amber-400 font-medium">Total Recovery</span>
            <span className="text-amber-400 font-bold text-lg">
              {formatCurrency(data.totalWithoutPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Lost Opportunity */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">Lost Opportunity</span>
            <Metric
              value={formatCurrency(data.priceRecoveryLost)}
              label=""
              size="md"
              color="red"
            />
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">vs Full Recovery</span>
            <p className="text-xl font-bold text-slate-300">
              {((data.totalWithoutPrice / data.fullRecoveryPotential) * 100).toFixed(0)}%
            </p>
            <span className="text-xs text-slate-400">of potential</span>
          </div>
        </div>
      </div>

      {/* Margin Impact */}
      <div className="p-4 bg-slate-800/50 rounded-lg">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Margin Impact</h4>
        <div className="flex items-center justify-between mb-3">
          <span className="text-slate-300">Current Margin</span>
          <span className="text-red-400 font-medium">{data.currentMargin}%</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-red-500 to-amber-500 rounded-full"
            style={{ width: `${(data.newMargin / data.targetMargin) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">New Margin</span>
            <p className="text-xl font-bold text-amber-400">{data.newMargin}%</p>
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">Gap to Target ({data.targetMargin}%)</span>
            <p className="text-xl font-bold text-red-400">{gapToTarget.toFixed(1)}pp</p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-amber-400 font-medium">Key Insight:</span> Price recovery is the
          largest lever. Without it, you only recover{" "}
          {((data.totalWithoutPrice / data.fullRecoveryPotential) * 100).toFixed(0)}% of
          potential and remain {gapToTarget.toFixed(1)} percentage points below target margin.
        </p>
      </div>
    </Card>
  );
}
