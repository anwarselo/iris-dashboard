import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface DelayCardProps {
  months: 3 | 6;
  data?: {
    monthlyLoss: number;
    totalLoss: number;
    totalCost: number;
    failureRiskIncrease: number;
  };
}

const defaultData = {
  3: {
    monthlyLoss: 192000,
    totalLoss: 575000,
    totalCost: 2436000,
    failureRiskIncrease: 8,
  },
  6: {
    monthlyLoss: 192000,
    totalLoss: 1150000,
    totalCost: 3011000,
    failureRiskIncrease: 15,
  },
};

export function DelayCard({ months, data }: DelayCardProps) {
  const scenarioData = data || defaultData[months];

  return (
    <Card glow="amber">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Delay {months} Months</CardHeader>
        <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full">
          {months === 3 ? "Not Recommended" : "Strongly Not Recommended"}
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Delaying action by {months} months while the machine continues operating at reduced
        efficiency compounds losses and increases failure risk.
      </p>

      {/* Loss Visualization */}
      <div className="mb-6">
        <div className="flex items-end justify-between h-32 gap-2">
          {Array.from({ length: months }).map((_, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-red-500/50 to-red-500/20 rounded-t-lg relative"
              style={{
                height: `${((i + 1) / months) * 100}%`,
              }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-400">
                Month {i + 1}
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-white font-medium whitespace-nowrap">
                {formatCurrency(scenarioData.monthlyLoss * (i + 1))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 text-center text-sm text-slate-400">
          Cumulative efficiency loss over {months} months
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <Metric
            value={formatCurrency(scenarioData.monthlyLoss)}
            label="Monthly Loss"
            size="md"
            color="red"
          />
        </div>

        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <Metric
            value={formatCurrency(scenarioData.totalLoss)}
            label={`${months}-Month Loss`}
            size="md"
            color="red"
          />
        </div>

        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <Metric
            value={formatCurrency(scenarioData.totalCost)}
            label="Total Cost"
            size="md"
            color="red"
          />
          <p className="text-xs text-slate-400 mt-1">Repair + Lost Revenue</p>
        </div>
      </div>

      {/* Failure Risk */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg mb-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">Catastrophic Failure Risk Increase</span>
            <p className="text-2xl font-bold text-amber-400 mt-1">
              +{scenarioData.failureRiskIncrease}%
            </p>
          </div>
          <div className="w-16 h-16 relative">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-700"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(15 + scenarioData.failureRiskIncrease) * 2.51} 251`}
                className="text-amber-400"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {15 + scenarioData.failureRiskIncrease}%
              </span>
            </div>
          </div>
        </div>
        <p className="text-sm text-slate-400 mt-2">
          Current risk (15%) + delay impact (+{scenarioData.failureRiskIncrease}%)
        </p>
      </div>

      {/* Comparison */}
      <div className="p-4 bg-slate-800/50 rounded-lg">
        <h4 className="text-sm font-medium text-slate-400 mb-3">
          Comparison: Act Now vs Delay {months} Months
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-green-500/10 border border-green-500/20 rounded">
            <span className="text-xs text-green-400">Act Now</span>
            <p className="text-white font-medium">{formatCurrency(1861000)}</p>
          </div>
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded">
            <span className="text-xs text-red-400">Delay {months} Months</span>
            <p className="text-white font-medium">{formatCurrency(scenarioData.totalCost)}</p>
          </div>
        </div>
        <p className="text-sm text-red-400 mt-3">
          Additional cost of delay:{" "}
          <span className="font-bold">{formatCurrency(scenarioData.totalCost - 1861000)}</span>
        </p>
      </div>
    </Card>
  );
}
