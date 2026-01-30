import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface FullRepairCardProps {
  data?: {
    diagnosticCost: number;
    partsCost: number;
    laborCost: number;
    downtimeCost: number;
    totalCost: number;
    annualSavings: number;
    efficiencyBefore: number;
    efficiencyAfter: number;
    paybackMonths: number;
    threeYearROI: number;
  };
}

const defaultData = {
  diagnosticCost: 26000,
  partsCost: 785000,
  laborCost: 350000,
  downtimeCost: 700000,
  totalCost: 1861000,
  annualSavings: 2300000,
  efficiencyBefore: 80,
  efficiencyAfter: 93,
  paybackMonths: 9.7,
  threeYearROI: 271,
};

export function FullRepairCard({ data = defaultData }: FullRepairCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Full Repair Scenario</CardHeader>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          Complete Solution
        </span>
      </div>

      {/* Cost Breakdown */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-3">Cost Breakdown</h4>
          <div className="space-y-2">
            <div className="flex justify-between p-2 bg-slate-800/50 rounded">
              <span className="text-slate-300">Diagnostic</span>
              <span className="text-white font-medium">
                {formatCurrency(data.diagnosticCost)}
              </span>
            </div>
            <div className="flex justify-between p-2 bg-slate-800/50 rounded">
              <span className="text-slate-300">Parts (Seals & Components)</span>
              <span className="text-white font-medium">
                {formatCurrency(data.partsCost)}
              </span>
            </div>
            <div className="flex justify-between p-2 bg-slate-800/50 rounded">
              <span className="text-slate-300">Labor</span>
              <span className="text-white font-medium">
                {formatCurrency(data.laborCost)}
              </span>
            </div>
            <div className="flex justify-between p-2 bg-slate-800/50 rounded">
              <span className="text-slate-300">Downtime (3 weeks)</span>
              <span className="text-white font-medium">
                {formatCurrency(data.downtimeCost)}
              </span>
            </div>
            <div className="flex justify-between p-3 bg-blue-500/10 border border-blue-500/20 rounded mt-2">
              <span className="text-blue-400 font-medium">Total Investment</span>
              <span className="text-blue-400 font-bold text-lg">
                {formatCurrency(data.totalCost)}
              </span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-3">Expected Outcome</h4>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400">Efficiency</span>
                <div className="flex items-center gap-2">
                  <span className="text-red-400">{data.efficiencyBefore}%</span>
                  <svg
                    className="w-4 h-4 text-green-400"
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
                  <span className="text-green-400 font-bold">{data.efficiencyAfter}%</span>
                </div>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-green-500 rounded-full"
                  style={{ width: `${data.efficiencyAfter}%` }}
                />
              </div>
            </div>

            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
              <Metric
                value={formatCurrency(data.annualSavings)}
                label="Annual Savings"
                size="md"
                color="green"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ROI Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Metric
            value={`${data.paybackMonths} months`}
            label="Payback Period"
            size="md"
            color="green"
          />
          <p className="text-sm text-slate-400 mt-2">Less than 1 year</p>
        </div>

        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Metric
            value={`${data.threeYearROI}%`}
            label="3-Year ROI"
            size="md"
            color="green"
          />
          <p className="text-sm text-slate-400 mt-2">
            Net gain: {formatCurrency(data.annualSavings * 3 - data.totalCost)}
          </p>
        </div>
      </div>
    </Card>
  );
}
