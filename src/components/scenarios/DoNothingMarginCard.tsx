import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface DoNothingMarginCardProps {
  data?: {
    year1: { margin: number; profit: number };
    year2: { margin: number; profit: number };
    year3: { margin: number; profit: number };
    threeYearCumulativeGap: number;
    historicalMargin: number;
    annualErosionRate: number;
  };
}

const defaultData = {
  year1: { margin: 6, profit: 3100000 },
  year2: { margin: 5, profit: 2600000 },
  year3: { margin: 4, profit: 2100000 },
  threeYearCumulativeGap: 40400000,
  historicalMargin: 14,
  annualErosionRate: 1,
};

export function DoNothingMarginCard({ data = defaultData }: DoNothingMarginCardProps) {
  const historicalProfit =
    (data.historicalMargin / 100) * (data.year1.profit / (data.year1.margin / 100));

  return (
    <Card glow="red">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Do Nothing (Margin)</CardHeader>
        <span className="px-3 py-1 bg-red-500/20 text-red-400 text-sm font-medium rounded-full">
          Continued Erosion
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        If nothing changes, margin erosion continues at approximately {data.annualErosionRate}%
        per year as competitive pressures persist.
      </p>

      {/* 3-Year Projection */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">3-Year Margin Projection</h4>
        <div className="grid grid-cols-3 gap-4">
          {[
            { year: "Year 1 (2026)", ...data.year1 },
            { year: "Year 2 (2027)", ...data.year2 },
            { year: "Year 3 (2028)", ...data.year3 },
          ].map((item, index) => (
            <div
              key={index}
              className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-red-500"
            >
              <span className="text-sm text-slate-400">{item.year}</span>
              <div className="mt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-red-400">{item.margin}%</span>
                  <span className="text-sm text-slate-500">margin</span>
                </div>
                <p className="text-white font-medium mt-1">{formatCurrency(item.profit)}</p>
                <span className="text-xs text-slate-400">gross profit</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Margin Decline Visualization */}
      <div className="p-4 bg-slate-800/50 rounded-lg mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Margin Trajectory</h4>
        <div className="relative h-32">
          {/* Historical line */}
          <div
            className="absolute left-0 right-0 border-t-2 border-dashed border-green-500/50"
            style={{ top: `${100 - (data.historicalMargin / 16) * 100}%` }}
          >
            <span className="absolute -top-5 right-0 text-xs text-green-400">
              Historical: {data.historicalMargin}%
            </span>
          </div>

          {/* Decline path */}
          <svg
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <path
              d={`M 10,${100 - (data.year1.margin / 16) * 100}
                  L 50,${100 - (data.year2.margin / 16) * 100}
                  L 90,${100 - (data.year3.margin / 16) * 100}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-red-500"
            />
            {/* Data points */}
            <circle
              cx="10"
              cy={100 - (data.year1.margin / 16) * 100}
              r="4"
              className="fill-red-500"
            />
            <circle
              cx="50"
              cy={100 - (data.year2.margin / 16) * 100}
              r="4"
              className="fill-red-500"
            />
            <circle
              cx="90"
              cy={100 - (data.year3.margin / 16) * 100}
              r="4"
              className="fill-red-500"
            />
          </svg>

          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 text-xs text-slate-500">16%</div>
          <div className="absolute left-0 bottom-0 text-xs text-slate-500">0%</div>
        </div>
        <div className="flex justify-between text-xs text-slate-400 mt-2">
          <span>2026</span>
          <span>2027</span>
          <span>2028</span>
        </div>
      </div>

      {/* Cumulative Gap */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">3-Year Cumulative Gap vs Historical</span>
            <Metric
              value={formatCurrency(data.threeYearCumulativeGap)}
              label=""
              size="lg"
              color="red"
            />
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">What You Could Have</span>
            <p className="text-xl font-bold text-green-400">
              {formatCurrency(historicalProfit * 3)}
            </p>
            <span className="text-xs text-slate-400">at {data.historicalMargin}% margin</span>
          </div>
        </div>
      </div>

      {/* Warning */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg mb-4">
        <div className="flex items-start gap-3">
          <svg
            className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5"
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
          <div>
            <h4 className="text-amber-400 font-medium">Compounding Problem</h4>
            <p className="text-slate-300 text-sm mt-1">
              Erosion doesn't stop at {data.year3.margin}%. Without intervention, competitive
              pressure continues, potentially pushing margins toward break-even levels.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="p-4 bg-slate-800/50 rounded-lg">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Do Nothing vs Act Now</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded">
            <span className="text-xs text-red-400">Do Nothing (3yr profit)</span>
            <p className="text-white font-medium">
              {formatCurrency(data.year1.profit + data.year2.profit + data.year3.profit)}
            </p>
          </div>
          <div className="p-3 bg-green-500/10 border border-green-500/20 rounded">
            <span className="text-xs text-green-400">Full Recovery (3yr profit)</span>
            <p className="text-white font-medium">{formatCurrency(historicalProfit * 3)}</p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-red-400 font-medium">Bottom Line:</span> "Do nothing" costs{" "}
          {formatCurrency(data.threeYearCumulativeGap)} over 3 years compared to historical
          performance. The gap widens every year.
        </p>
      </div>
    </Card>
  );
}
