import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface CustomersLeaveCardProps {
  attritionRate?: number;
  data?: {
    totalAccounts: number;
    accountsLeaving: number;
    revenueLost: number;
    currentMarginOnLost: number;
    replacementMargin: number;
    netMarginGain: number;
    revenueAtRisk: number;
  };
}

const defaultData = {
  totalAccounts: 12,
  accountsLeaving: 2,
  revenueLost: 8625000,
  currentMarginOnLost: 6,
  replacementMargin: 28,
  netMarginGain: 22,
  revenueAtRisk: 51750000,
};

export function CustomersLeaveCard({
  attritionRate = 15,
  data = defaultData,
}: CustomersLeaveCardProps) {
  const marginDelta = data.replacementMargin - data.currentMarginOnLost;
  const marginGainAmount = (data.revenueLost * marginDelta) / 100;

  return (
    <Card glow="blue">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Customer Attrition Scenario</CardHeader>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          {attritionRate}% Leave
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        If {attritionRate}% of accounts leave due to price recovery efforts, what's the net
        impact?
      </p>

      {/* Attrition Visualization */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Account Impact</h4>
        <div className="grid grid-cols-12 gap-2">
          {Array.from({ length: data.totalAccounts }).map((_, i) => (
            <div
              key={i}
              className={`h-12 rounded-lg flex items-center justify-center text-xs font-bold ${
                i < data.totalAccounts - data.accountsLeaving
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3 text-sm">
          <span className="text-green-400">
            {data.totalAccounts - data.accountsLeaving} accounts stay
          </span>
          <span className="text-red-400">{data.accountsLeaving} accounts leave</span>
        </div>
      </div>

      {/* Financial Impact */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <span className="text-sm text-slate-400">Revenue Lost</span>
          <Metric
            value={formatCurrency(data.revenueLost)}
            label=""
            size="md"
            color="red"
          />
          <p className="text-xs text-slate-400 mt-1">
            At {data.currentMarginOnLost}% margin
          </p>
        </div>

        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <span className="text-sm text-slate-400">If Replaced at Standard Margin</span>
          <Metric
            value={formatCurrency(marginGainAmount)}
            label=""
            size="md"
            color="green"
          />
          <p className="text-xs text-slate-400 mt-1">
            At {data.replacementMargin}% margin
          </p>
        </div>
      </div>

      {/* The Counterintuitive Insight */}
      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-green-400 font-semibold">The Counterintuitive Insight</h4>
            <p className="text-white mt-2">
              Losing {data.currentMarginOnLost}% margin customers and replacing them with{" "}
              {data.replacementMargin}% margin customers is a{" "}
              <span className="text-green-400 font-bold">+{marginDelta} percentage point gain</span>
            </p>
            <p className="text-slate-300 text-sm mt-2">
              You stop subsidizing unprofitable business and replace it with standard-margin
              business.
            </p>
          </div>
        </div>
      </div>

      {/* Margin Comparison */}
      <div className="p-4 bg-slate-800/50 rounded-lg mb-4">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Margin Comparison</h4>
        <div className="flex items-end gap-4 h-24">
          <div className="flex-1">
            <div
              className="bg-red-500 rounded-t mx-auto"
              style={{ height: `${(data.currentMarginOnLost / 30) * 100}%`, width: "60%" }}
            />
            <p className="text-center mt-2">
              <span className="text-lg font-bold text-red-400">{data.currentMarginOnLost}%</span>
              <br />
              <span className="text-xs text-slate-400">Leaving Accounts</span>
            </p>
          </div>
          <div className="flex-1">
            <div
              className="bg-green-500 rounded-t mx-auto"
              style={{ height: `${(data.replacementMargin / 30) * 100}%`, width: "60%" }}
            />
            <p className="text-center mt-2">
              <span className="text-lg font-bold text-green-400">{data.replacementMargin}%</span>
              <br />
              <span className="text-xs text-slate-400">Replacement Business</span>
            </p>
          </div>
        </div>
      </div>

      {/* Net Impact */}
      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">Net Margin Impact</span>
            <p className="text-2xl font-bold text-green-400">
              +{marginDelta}pp on replaced revenue
            </p>
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">Annual Gain</span>
            <p className="text-xl font-bold text-green-400">
              {formatCurrency(marginGainAmount)}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-blue-400 font-medium">Key Insight:</span> Fear of losing 6%
          margin customers shouldn't prevent price recovery. If they leave and you replace them
          at company standard ({data.replacementMargin}%), you gain{" "}
          {formatCurrency(marginGainAmount)} annually on that revenue.
        </p>
      </div>
    </Card>
  );
}
