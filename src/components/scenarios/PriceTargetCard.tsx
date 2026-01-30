import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";
import { useState } from "react";

interface PriceTargetCardProps {
  initialTarget?: number;
  data?: {
    valuePerPoint: number;
    revenueAtRisk: number;
    attritionRiskByTarget: Record<number, number>;
  };
  onTargetChange?: (target: number) => void;
}

const defaultData = {
  valuePerPoint: 518000,
  revenueAtRisk: 51750000,
  attritionRiskByTarget: {
    3: 5,
    5: 10,
    7: 15,
    10: 25,
  },
};

export function PriceTargetCard({
  initialTarget = 7,
  data = defaultData,
  onTargetChange,
}: PriceTargetCardProps) {
  const [target, setTarget] = useState(initialTarget);

  const handleTargetChange = (newTarget: number) => {
    setTarget(newTarget);
    onTargetChange?.(newTarget);
  };

  const recoveryAmount = target * data.valuePerPoint;
  const attritionRisk = data.attritionRiskByTarget[target] || 15;

  return (
    <Card glow="blue">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Price Recovery Target</CardHeader>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          Interactive
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Every percentage point of price recovery is worth approximately{" "}
        <span className="text-green-400 font-semibold">
          {formatCurrency(data.valuePerPoint)}
        </span>{" "}
        annually.
      </p>

      {/* Target Selector */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Select Price Recovery Target</h4>
        <div className="grid grid-cols-4 gap-2">
          {[3, 5, 7, 10].map((t) => (
            <button
              key={t}
              onClick={() => handleTargetChange(t)}
              className={`p-4 rounded-lg border-2 transition-all ${
                target === t
                  ? "bg-blue-500/20 border-blue-500 text-blue-400"
                  : "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600"
              }`}
            >
              <span className="text-2xl font-bold">{t}%</span>
              {t === 7 && (
                <span className="block text-xs mt-1 text-green-400">Recommended</span>
              )}
              {t === 10 && (
                <span className="block text-xs mt-1 text-amber-400">Aggressive</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Recovery Calculation */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <span className="text-sm text-slate-400">Annual Recovery at {target}%</span>
          <Metric
            value={formatCurrency(recoveryAmount)}
            label=""
            size="lg"
            color="green"
          />
        </div>

        <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <span className="text-sm text-slate-400">Estimated Attrition Risk</span>
          <Metric value={`${attritionRisk}%`} label="" size="lg" color="amber" />
          <p className="text-xs text-slate-400 mt-1">
            ~{Math.round(12 * (attritionRisk / 100))} of 12 accounts
          </p>
        </div>
      </div>

      {/* Value Scale */}
      <div className="p-4 bg-slate-800/50 rounded-lg mb-4">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Value Per Percentage Point</h4>
        <div className="space-y-2">
          {[3, 5, 7, 10].map((t) => (
            <div key={t} className="flex items-center gap-3">
              <span className="text-sm text-slate-400 w-12">{t}%</span>
              <div className="flex-1 h-6 bg-slate-700 rounded overflow-hidden">
                <div
                  className={`h-full rounded ${
                    t <= target ? "bg-green-500" : "bg-slate-600"
                  }`}
                  style={{ width: `${(t / 10) * 100}%` }}
                />
              </div>
              <span
                className={`text-sm font-medium w-24 text-right ${
                  t <= target ? "text-green-400" : "text-slate-500"
                }`}
              >
                {formatCurrency(t * data.valuePerPoint)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Risk/Reward Summary */}
      <div
        className={`p-4 rounded-lg ${
          target <= 7
            ? "bg-green-500/10 border border-green-500/20"
            : "bg-amber-500/10 border border-amber-500/20"
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
              target <= 7 ? "bg-green-500/20" : "bg-amber-500/20"
            }`}
          >
            {target <= 7 ? (
              <svg
                className="w-5 h-5 text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            )}
          </div>
          <div>
            <h4
              className={`font-semibold ${target <= 7 ? "text-green-400" : "text-amber-400"}`}
            >
              {target <= 7 ? "Balanced Approach" : "Aggressive Approach"}
            </h4>
            <p className="text-slate-300 text-sm mt-1">
              {target <= 7
                ? `At ${target}%, recovery of ${formatCurrency(recoveryAmount)} balances margin improvement with customer retention.`
                : `At ${target}%, you maximize recovery but risk losing ${attritionRisk}% of accounts. Consider whether the extra ${formatCurrency((target - 7) * data.valuePerPoint)} is worth the relationship risk.`}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
