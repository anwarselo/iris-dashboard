import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface ShutdownCardProps {
  data?: {
    lostRevenue: number;
    lostMargin: number;
    fixedCostsStillIncurred: number;
    netAnnualLoss: number;
    comparisonToOperating: number;
  };
}

const defaultData = {
  lostRevenue: 103000000,
  lostMargin: 24700000,
  fixedCostsStillIncurred: 8400000,
  netAnnualLoss: 33100000,
  comparisonToOperating: 30800000,
};

export function ShutdownCard({ data = defaultData }: ShutdownCardProps) {
  return (
    <Card glow="red">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Shutdown Production Line</CardHeader>
        <span className="px-3 py-1 bg-red-500/20 text-red-400 text-sm font-medium rounded-full">
          Not Viable
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Completely shutting down the SMS 3000-ton press line would eliminate the capacity problem
        but devastate company financials.
      </p>

      {/* Impact Overview */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <Metric
            value={formatCurrency(data.lostRevenue)}
            label="Lost Revenue"
            size="md"
            color="red"
          />
          <p className="text-sm text-slate-400 mt-2">58% of subsidiary revenue</p>
        </div>

        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <Metric
            value={formatCurrency(data.lostMargin)}
            label="Lost Gross Margin"
            size="md"
            color="red"
          />
          <p className="text-sm text-slate-400 mt-2">At 24% average margin</p>
        </div>
      </div>

      {/* Financial Breakdown */}
      <div className="p-4 bg-slate-800/50 rounded-lg mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Financial Impact Breakdown</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-300">Lost Revenue</span>
            <span className="text-red-400 font-medium">{formatCurrency(data.lostRevenue)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-300">Lost Gross Margin</span>
            <span className="text-red-400 font-medium">-{formatCurrency(data.lostMargin)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-300">Fixed Costs (still incurred)</span>
            <span className="text-amber-400 font-medium">-{formatCurrency(data.fixedCostsStillIncurred)}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-slate-700">
            <span className="text-white font-semibold">Net Annual Loss</span>
            <span className="text-red-400 font-bold text-xl">
              {formatCurrency(data.netAnnualLoss)}
            </span>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
              />
            </svg>
          </div>
          <div className="flex-1">
            <span className="text-sm text-slate-400">Compared to Operating at 80% Efficiency</span>
            <p className="text-2xl font-bold text-red-400">
              {formatCurrency(data.comparisonToOperating)} worse
            </p>
          </div>
        </div>
      </div>

      {/* Visual Comparison */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Annual Outcome Comparison</h4>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-green-400">Repair & Operate</span>
              <span className="text-green-400">+{formatCurrency(data.lostMargin - 1861000)}</span>
            </div>
            <div className="h-6 bg-slate-700 rounded overflow-hidden">
              <div className="h-full bg-green-500 rounded" style={{ width: "100%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-amber-400">Operate at 80%</span>
              <span className="text-amber-400">+{formatCurrency(data.lostMargin - 2300000)}</span>
            </div>
            <div className="h-6 bg-slate-700 rounded overflow-hidden">
              <div className="h-full bg-amber-500 rounded" style={{ width: "90%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-red-400">Shutdown</span>
              <span className="text-red-400">-{formatCurrency(data.netAnnualLoss)}</span>
            </div>
            <div className="h-6 bg-slate-700 rounded overflow-hidden">
              <div className="h-full bg-red-500 rounded" style={{ width: "0%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-red-400 font-medium">Conclusion:</span> Shutdown is not a viable
          option. Even operating at 80% efficiency generates{" "}
          {formatCurrency(data.comparisonToOperating)} more than shutdown. This press is
          essential to company operations.
        </p>
      </div>
    </Card>
  );
}
