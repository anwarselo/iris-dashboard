import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface OutsourceCardProps {
  data?: {
    lostCapacityPercent: number;
    inHouseCostPerKg: number;
    outsourcedCostPerKg: number;
    annualMarginLoss: number;
    repairCost: number;
    costMultiple: number;
  };
}

const defaultData = {
  lostCapacityPercent: 20,
  inHouseCostPerKg: 6.47,
  outsourcedCostPerKg: 7.80,
  annualMarginLoss: 4044902,
  repairCost: 1861000,
  costMultiple: 6.5,
};

export function OutsourceCard({ data = defaultData }: OutsourceCardProps) {
  const costDifference = data.outsourcedCostPerKg - data.inHouseCostPerKg;
  const percentIncrease = ((costDifference / data.inHouseCostPerKg) * 100).toFixed(1);

  return (
    <Card glow="amber">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Outsource Production</CardHeader>
        <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full">
          Short-Term Bridge Only
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Outsourcing {data.lostCapacityPercent}% of production to third-party extruders maintains
        delivery commitments but significantly erodes margins.
      </p>

      {/* Cost Comparison */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <h4 className="text-sm font-medium text-green-400 mb-2">In-House Cost</h4>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-green-400">
              AED {data.inHouseCostPerKg.toFixed(2)}
            </span>
            <span className="text-slate-400">/kg</span>
          </div>
        </div>

        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <h4 className="text-sm font-medium text-red-400 mb-2">Outsourced Cost</h4>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-red-400">
              AED {data.outsourcedCostPerKg.toFixed(2)}
            </span>
            <span className="text-slate-400">/kg</span>
          </div>
          <p className="text-sm text-red-400 mt-1">+{percentIncrease}% premium</p>
        </div>
      </div>

      {/* Capacity Visualization */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Production Split</h4>
        <div className="h-8 bg-slate-800 rounded-full overflow-hidden flex">
          <div
            className="bg-green-500 flex items-center justify-center text-xs font-medium text-white"
            style={{ width: `${100 - data.lostCapacityPercent}%` }}
          >
            {100 - data.lostCapacityPercent}% In-House
          </div>
          <div
            className="bg-amber-500 flex items-center justify-center text-xs font-medium text-white"
            style={{ width: `${data.lostCapacityPercent}%` }}
          >
            {data.lostCapacityPercent}% Outsourced
          </div>
        </div>
      </div>

      {/* Annual Impact */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">Annual Margin Loss</span>
            <Metric
              value={formatCurrency(data.annualMarginLoss)}
              label=""
              size="lg"
              color="red"
            />
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">vs Repair Cost</span>
            <p className="text-2xl font-bold text-amber-400">{data.costMultiple}x</p>
            <span className="text-xs text-slate-400">more expensive per year</span>
          </div>
        </div>
      </div>

      {/* Comparison with Repair */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <h4 className="text-sm font-medium text-green-400 mb-2">Repair Option</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">One-time cost</span>
              <span className="text-white font-medium">{formatCurrency(data.repairCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Ongoing cost</span>
              <span className="text-green-400 font-medium">AED 0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Full capacity</span>
              <span className="text-green-400 font-medium">Restored</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <h4 className="text-sm font-medium text-amber-400 mb-2">Outsource Option</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">One-time cost</span>
              <span className="text-white font-medium">AED 0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Annual cost</span>
              <span className="text-red-400 font-medium">{formatCurrency(data.annualMarginLoss)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Capacity</span>
              <span className="text-amber-400 font-medium">80% In-House</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-amber-400 font-medium">Recommendation:</span> Outsourcing costs{" "}
          {formatCurrency(data.annualMarginLoss)} per year—{data.costMultiple}x the repair cost.
          Only viable as a short-term bridge during the 3-week repair window.
        </p>
      </div>
    </Card>
  );
}
