import { formatCurrency } from "../../lib/utils";
import { cn } from "../../lib/utils";

interface CustomerHeatmapProps {
  accounts: Array<{ name: string; revenue: number; margin: number }>;
}

export function CustomerHeatmap({ accounts }: CustomerHeatmapProps) {
  // Sort by revenue descending
  const sortedAccounts = [...accounts].sort((a, b) => b.revenue - a.revenue);

  const getMarginColor = (margin: number) => {
    if (margin >= 20) return "bg-green-500";
    if (margin >= 15) return "bg-green-400";
    if (margin >= 10) return "bg-yellow-400";
    if (margin >= 7) return "bg-orange-400";
    return "bg-red-500";
  };

  const getMarginTextColor = (margin: number) => {
    if (margin >= 20) return "text-green-400";
    if (margin >= 15) return "text-green-300";
    if (margin >= 10) return "text-yellow-400";
    if (margin >= 7) return "text-orange-400";
    return "text-red-400";
  };

  return (
    <div className="space-y-3">
      {sortedAccounts.map((account, index) => (
        <div
          key={account.name}
          className="flex items-center gap-4 p-3 bg-slate-800/30 rounded-lg"
        >
          <span className="w-6 text-center text-slate-500 text-sm">{index + 1}</span>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white font-medium">{account.name}</span>
              <span className="text-slate-400 text-sm">
                {formatCurrency(account.revenue)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full", getMarginColor(account.margin))}
                  style={{ width: `${Math.min(account.margin * 3, 100)}%` }}
                />
              </div>
              <span className={cn("text-sm font-medium w-12 text-right", getMarginTextColor(account.margin))}>
                {account.margin.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-xs text-slate-400">20%+</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-400 rounded" />
          <span className="text-xs text-slate-400">10-15%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-400 rounded" />
          <span className="text-xs text-slate-400">7-10%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span className="text-xs text-slate-400">&lt;7%</span>
        </div>
      </div>
    </div>
  );
}
