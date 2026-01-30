import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface NoSupplierSavingsCardProps {
  data?: {
    supplierSavingsLost: number;
    priceRecovery: number;
    paymentTermsSavings: number;
    totalWithoutSupplier: number;
    fullRecoveryPotential: number;
    currentMargin: number;
    newMargin: number;
  };
}

const defaultData = {
  supplierSavingsLost: 1500000,
  priceRecovery: 3626000,
  paymentTermsSavings: 420074,
  totalWithoutSupplier: 4046074,
  fullRecoveryPotential: 5546074,
  currentMargin: 6,
  newMargin: 13.8,
};

export function NoSupplierSavingsCard({ data = defaultData }: NoSupplierSavingsCardProps) {
  return (
    <Card glow="amber">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>No Supplier Savings</CardHeader>
        <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full">
          Partial Solution
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        If supplier negotiations fail or no competitive alternatives emerge, we can only recover
        from the sales side.
      </p>

      {/* Recovery Breakdown */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Recovery Breakdown</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded">
            <span className="text-slate-300">Price Recovery (7%)</span>
            <span className="text-green-400 font-medium">
              {formatCurrency(data.priceRecovery)}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded">
            <span className="text-slate-300">Payment Terms Savings</span>
            <span className="text-green-400 font-medium">
              {formatCurrency(data.paymentTermsSavings)}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-red-500/10 border border-red-500/20 rounded">
            <span className="text-slate-300">Supplier Savings</span>
            <div className="flex items-center gap-2">
              <span className="text-red-400 font-medium line-through">
                {formatCurrency(data.supplierSavingsLost)}
              </span>
              <span className="text-red-400">AED 0</span>
            </div>
          </div>
          <div className="flex justify-between items-center p-3 bg-amber-500/10 border border-amber-500/20 rounded mt-2">
            <span className="text-amber-400 font-medium">Total Recovery</span>
            <span className="text-amber-400 font-bold text-lg">
              {formatCurrency(data.totalWithoutSupplier)}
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
              value={formatCurrency(data.supplierSavingsLost)}
              label=""
              size="md"
              color="red"
            />
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">Recovered</span>
            <p className="text-xl font-bold text-green-400">
              {((data.totalWithoutSupplier / data.fullRecoveryPotential) * 100).toFixed(0)}%
            </p>
            <span className="text-xs text-slate-400">of potential</span>
          </div>
        </div>
      </div>

      {/* Margin Progress */}
      <div className="p-4 bg-slate-800/50 rounded-lg">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Margin Recovery</h4>
        <div className="flex items-end gap-4 h-32">
          <div className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-red-500 rounded-t"
              style={{ height: `${(data.currentMargin / 20) * 100}%` }}
            />
            <span className="text-xs text-slate-400 mt-2">Current</span>
            <span className="text-lg font-bold text-red-400">{data.currentMargin}%</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-amber-500 rounded-t"
              style={{ height: `${(data.newMargin / 20) * 100}%` }}
            />
            <span className="text-xs text-slate-400 mt-2">Without Supplier</span>
            <span className="text-lg font-bold text-amber-400">{data.newMargin}%</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-green-500 rounded-t"
              style={{ height: `${(14 / 20) * 100}%` }}
            />
            <span className="text-xs text-slate-400 mt-2">Full Recovery</span>
            <span className="text-lg font-bold text-green-400">14%+</span>
          </div>
        </div>
      </div>

      {/* Why This Matters */}
      <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <h4 className="text-blue-400 font-medium mb-2">Why Supplier Negotiation Matters</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            Nordic Greystone raised prices 11% without competitive pressure
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            Global Metals Alliance and Pacific Source offer 8% lower pricing
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            Up to 50% of volume could shift to alternatives
          </li>
        </ul>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-amber-400 font-medium">Key Insight:</span> Without competitive
          bidding, you're leaving {formatCurrency(data.supplierSavingsLost)} on the table
          annually. Even partial supplier switching creates negotiating leverage.
        </p>
      </div>
    </Card>
  );
}
