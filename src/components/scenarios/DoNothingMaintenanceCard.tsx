import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface DoNothingMaintenanceCardProps {
  data?: {
    year1: { efficiency: number; loss: number };
    year2: { efficiency: number; loss: number };
    year3: { efficiency: number; loss: number };
    threeYearTotal: number;
    catastrophicExposureLow: number;
    catastrophicExposureHigh: number;
  };
}

const defaultData = {
  year1: { efficiency: 80, loss: 2300000 },
  year2: { efficiency: 75, loss: 2800000 },
  year3: { efficiency: 70, loss: 3300000 },
  threeYearTotal: 8400000,
  catastrophicExposureLow: 13000000,
  catastrophicExposureHigh: 19000000,
};

export function DoNothingMaintenanceCard({
  data = defaultData,
}: DoNothingMaintenanceCardProps) {
  return (
    <Card glow="red">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Do Nothing</CardHeader>
        <span className="px-3 py-1 bg-red-500/20 text-red-400 text-sm font-medium rounded-full">
          Most Expensive Option
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Continuing operations without intervention leads to progressive efficiency decline and
        increasing catastrophic failure risk.
      </p>

      {/* 3-Year Projection */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">3-Year Projection</h4>
        <div className="grid grid-cols-3 gap-4">
          {[
            { year: "Year 1", ...data.year1 },
            { year: "Year 2", ...data.year2 },
            { year: "Year 3", ...data.year3 },
          ].map((item, index) => (
            <div
              key={index}
              className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-red-500"
            >
              <span className="text-sm text-slate-400">{item.year}</span>
              <div className="mt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-red-400">{item.efficiency}%</span>
                  <span className="text-sm text-slate-500">efficiency</span>
                </div>
                <p className="text-white font-medium mt-1">{formatCurrency(item.loss)}</p>
                <span className="text-xs text-slate-400">annual loss</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3-Year Total */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">3-Year Cumulative Loss</span>
            <Metric
              value={formatCurrency(data.threeYearTotal)}
              label=""
              size="lg"
              color="red"
            />
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">vs Full Repair</span>
            <p className="text-2xl font-bold text-red-400">
              +{formatCurrency(data.threeYearTotal - 1861000)}
            </p>
            <span className="text-xs text-slate-400">additional cost</span>
          </div>
        </div>
      </div>

      {/* Catastrophic Failure Risk */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
        <div className="flex items-start gap-4">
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
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="text-red-400 font-semibold">Catastrophic Failure Exposure</h4>
            <p className="text-slate-300 mt-1">
              If the machine fails catastrophically, exposure ranges from:
            </p>
            <div className="flex items-center gap-4 mt-3">
              <div className="p-3 bg-slate-800/50 rounded">
                <span className="text-xs text-slate-400">Low Estimate</span>
                <p className="text-white font-bold">
                  {formatCurrency(data.catastrophicExposureLow)}
                </p>
              </div>
              <span className="text-slate-500">to</span>
              <div className="p-3 bg-slate-800/50 rounded">
                <span className="text-xs text-slate-400">High Estimate</span>
                <p className="text-white font-bold">
                  {formatCurrency(data.catastrophicExposureHigh)}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-3">
              Includes: emergency repairs, expedited shipping, extended downtime, lost contracts
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-red-400 font-medium">Bottom Line:</span> "Do nothing" is not
          free. It is the most expensive option, costing{" "}
          {formatCurrency(data.threeYearTotal - 1861000)} more than repair over 3 years, plus
          catastrophic failure exposure up to {formatCurrency(data.catastrophicExposureHigh)}.
        </p>
      </div>
    </Card>
  );
}
