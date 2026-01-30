import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface NewMachineCardProps {
  data?: {
    machineCost: number;
    newEfficiency: number;
    paybackYears: number;
    repairPaybackMonths: number;
    annualSavingsVsRepair: number;
  };
}

const defaultData = {
  machineCost: 33930000,
  newEfficiency: 98,
  paybackYears: 12.3,
  repairPaybackMonths: 9.7,
  annualSavingsVsRepair: 300000,
};

export function NewMachineCard({ data = defaultData }: NewMachineCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Replace with New Machine</CardHeader>
        <span className="px-3 py-1 bg-slate-500/20 text-slate-400 text-sm font-medium rounded-full">
          Not Financially Justified
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Purchasing a new SMS 3000-ton press would restore full efficiency but cannot be
        financially justified when repair offers similar outcomes at a fraction of the cost.
      </p>

      {/* Machine Cost */}
      <div className="p-4 bg-slate-800/50 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">New Machine Cost</span>
            <Metric value={formatCurrency(data.machineCost)} label="" size="lg" />
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">New Efficiency</span>
            <p className="text-3xl font-bold text-green-400">{data.newEfficiency}%</p>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-slate-500">
          <h4 className="text-sm font-medium text-slate-400 mb-2">New Machine</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Cost</span>
              <span className="text-white font-medium">{formatCurrency(data.machineCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Payback</span>
              <span className="text-amber-400 font-medium">{data.paybackYears} years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Efficiency</span>
              <span className="text-green-400 font-medium">{data.newEfficiency}%</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg border-l-4 border-green-500">
          <h4 className="text-sm font-medium text-green-400 mb-2">Repair (Recommended)</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Cost</span>
              <span className="text-white font-medium">{formatCurrency(1861000)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Payback</span>
              <span className="text-green-400 font-medium">{data.repairPaybackMonths} months</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Efficiency</span>
              <span className="text-green-400 font-medium">93%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cost Multiple */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg mb-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">New Machine vs Repair</span>
            <p className="text-2xl font-bold text-amber-400">
              {(data.machineCost / 1861000).toFixed(1)}x more expensive
            </p>
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">Marginal Efficiency Gain</span>
            <p className="text-xl font-bold text-slate-300">+5%</p>
            <span className="text-xs text-slate-400">98% vs 93%</span>
          </div>
        </div>
      </div>

      {/* Additional Efficiency Value */}
      <div className="p-4 bg-slate-800/50 rounded-lg">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Marginal Value Analysis</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-300">Additional efficiency (98% - 93%)</span>
            <span className="text-white font-medium">5%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Annual value of 5% efficiency</span>
            <span className="text-white font-medium">{formatCurrency(data.annualSavingsVsRepair)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Premium paid for 5% efficiency</span>
            <span className="text-white font-medium">{formatCurrency(data.machineCost - 1861000)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-700">
            <span className="text-slate-300">Years to recover premium</span>
            <span className="text-red-400 font-medium">
              {((data.machineCost - 1861000) / data.annualSavingsVsRepair).toFixed(0)} years
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-amber-400 font-medium">Recommendation:</span> The 5% efficiency
          gain from a new machine does not justify the {(data.machineCost / 1861000).toFixed(1)}x
          cost premium. Repair achieves 93% efficiency at a fraction of the cost with 9.7-month
          payback.
        </p>
      </div>
    </Card>
  );
}
