import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

type ScenarioKey =
  | "full_recovery"
  | "no_price"
  | "no_supplier"
  | "customers_leave"
  | "terms_only"
  | "do_nothing";

interface ScenarioData {
  name: string;
  recovery: number;
  newMargin: number;
  risk: string;
  recommended: boolean;
}

interface MarginComparisonViewProps {
  scenarios?: ScenarioKey[];
  highlightBest?: boolean;
}

const scenarioDatabase: Record<ScenarioKey, ScenarioData> = {
  full_recovery: {
    name: "Full Recovery",
    recovery: 5546074,
    newMargin: 14,
    risk: "Low",
    recommended: true,
  },
  no_price: {
    name: "No Price Recovery",
    recovery: 1920074,
    newMargin: 9.7,
    risk: "None",
    recommended: false,
  },
  no_supplier: {
    name: "No Supplier Savings",
    recovery: 4046074,
    newMargin: 13.8,
    risk: "None",
    recommended: false,
  },
  customers_leave: {
    name: "15% Attrition",
    recovery: 4200000,
    newMargin: 12.5,
    risk: "Medium",
    recommended: false,
  },
  terms_only: {
    name: "Terms Only",
    recovery: 420074,
    newMargin: 6.8,
    risk: "None",
    recommended: false,
  },
  do_nothing: {
    name: "Do Nothing",
    recovery: 0,
    newMargin: 4,
    risk: "High",
    recommended: false,
  },
};

export function MarginComparisonView({
  scenarios = ["full_recovery", "no_price", "no_supplier", "do_nothing"],
  highlightBest = true,
}: MarginComparisonViewProps) {
  const selectedScenarios = scenarios.map((key) => ({
    key,
    ...scenarioDatabase[key],
  }));

  const bestScenario = selectedScenarios.find((s) => s.recommended);
  const currentMargin = 6;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Margin Recovery Options</h2>
          <p className="text-slate-400 mt-1">
            Current margin: <span className="text-red-400">{currentMargin}%</span> | Target:{" "}
            <span className="text-green-400">14%</span>
          </p>
        </div>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          {selectedScenarios.length} Scenarios
        </span>
      </div>

      {/* Comparison Grid */}
      <div className={`grid grid-cols-${Math.min(selectedScenarios.length, 4)} gap-4`}>
        {selectedScenarios.map((scenario) => (
          <Card
            key={scenario.key}
            glow={highlightBest && scenario.recommended ? "green" : undefined}
            className={`relative ${
              highlightBest && scenario.recommended ? "ring-2 ring-green-500/50" : ""
            }`}
          >
            {highlightBest && scenario.recommended && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                  RECOMMENDED
                </span>
              </div>
            )}

            <CardHeader>{scenario.name}</CardHeader>

            <div className="space-y-4 mt-4">
              {/* Recovery Amount */}
              <div>
                <span className="text-sm text-slate-400">Annual Recovery</span>
                <p
                  className={`text-2xl font-bold ${
                    scenario.recovery > 4000000
                      ? "text-green-400"
                      : scenario.recovery > 1000000
                        ? "text-amber-400"
                        : "text-red-400"
                  }`}
                >
                  {scenario.recovery > 0 ? formatCurrency(scenario.recovery) : "AED 0"}
                </p>
              </div>

              {/* New Margin */}
              <div>
                <span className="text-sm text-slate-400">Resulting Margin</span>
                <div className="flex items-baseline gap-2">
                  <p
                    className={`text-xl font-bold ${
                      scenario.newMargin >= 12
                        ? "text-green-400"
                        : scenario.newMargin >= 8
                          ? "text-amber-400"
                          : "text-red-400"
                    }`}
                  >
                    {scenario.newMargin}%
                  </p>
                  <span
                    className={`text-sm ${
                      scenario.newMargin > currentMargin ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {scenario.newMargin > currentMargin
                      ? `+${(scenario.newMargin - currentMargin).toFixed(1)}pp`
                      : `${(scenario.newMargin - currentMargin).toFixed(1)}pp`}
                  </span>
                </div>
              </div>

              {/* Margin Progress */}
              <div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      scenario.newMargin >= 12
                        ? "bg-green-500"
                        : scenario.newMargin >= 8
                          ? "bg-amber-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${(scenario.newMargin / 16) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0%</span>
                  <span>Target: 14%</span>
                </div>
              </div>

              {/* Risk */}
              <div>
                <span className="text-sm text-slate-400">Implementation Risk</span>
                <span
                  className={`ml-2 px-2 py-0.5 text-xs font-medium rounded ${
                    scenario.risk === "None"
                      ? "bg-green-500/20 text-green-400"
                      : scenario.risk === "Low"
                        ? "bg-green-500/20 text-green-400"
                        : scenario.risk === "Medium"
                          ? "bg-amber-500/20 text-amber-400"
                          : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {scenario.risk}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Stacked Recovery Chart */}
      <Card>
        <CardHeader>Recovery Breakdown by Scenario</CardHeader>
        <div className="mt-4 space-y-3">
          {selectedScenarios.map((scenario) => {
            const maxRecovery = Math.max(...selectedScenarios.map((s) => s.recovery), 1);
            const width = (scenario.recovery / maxRecovery) * 100;

            return (
              <div key={scenario.key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{scenario.name}</span>
                  <span
                    className={`font-medium ${
                      scenario.recommended ? "text-green-400" : "text-white"
                    }`}
                  >
                    {scenario.recovery > 0 ? formatCurrency(scenario.recovery) : "AED 0"}
                  </span>
                </div>
                <div className="h-6 bg-slate-700 rounded overflow-hidden">
                  <div
                    className={`h-full rounded ${
                      scenario.recommended
                        ? "bg-green-500"
                        : scenario.recovery > 2000000
                          ? "bg-amber-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${Math.max(width, 2)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Margin Trajectory Comparison */}
      <Card>
        <CardHeader>Margin Trajectory Comparison</CardHeader>
        <div className="mt-4 flex items-end gap-4 h-40">
          {/* Current */}
          <div className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-red-500 rounded-t max-w-20 mx-auto"
              style={{ height: `${(currentMargin / 16) * 100}%` }}
            />
            <span className="text-xs text-slate-400 mt-2">Current</span>
            <span className="text-lg font-bold text-red-400">{currentMargin}%</span>
          </div>

          {/* Scenarios */}
          {selectedScenarios.map((scenario) => (
            <div key={scenario.key} className="flex-1 flex flex-col items-center">
              <div
                className={`w-full rounded-t max-w-20 mx-auto ${
                  scenario.recommended
                    ? "bg-green-500"
                    : scenario.newMargin >= 10
                      ? "bg-amber-500"
                      : "bg-slate-500"
                }`}
                style={{ height: `${(scenario.newMargin / 16) * 100}%` }}
              />
              <span className="text-xs text-slate-400 mt-2 text-center truncate w-full">
                {scenario.name}
              </span>
              <span
                className={`text-lg font-bold ${
                  scenario.recommended
                    ? "text-green-400"
                    : scenario.newMargin >= 10
                      ? "text-amber-400"
                      : "text-slate-400"
                }`}
              >
                {scenario.newMargin}%
              </span>
            </div>
          ))}

          {/* Target Line (visual only) */}
          <div className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-green-500/30 border-2 border-dashed border-green-500 rounded-t max-w-20 mx-auto"
              style={{ height: `${(14 / 16) * 100}%` }}
            />
            <span className="text-xs text-slate-400 mt-2">Target</span>
            <span className="text-lg font-bold text-green-400">14%</span>
          </div>
        </div>
      </Card>

      {/* Summary */}
      {bestScenario && (
        <Card glow="green">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-400">Recommended Strategy</h3>
              <p className="text-slate-300">
                Pursue <span className="text-white font-medium">full recovery</span> using all
                three levers: 7% price recovery, supplier competitive bidding, and payment terms
                reset. Target: {formatCurrency(bestScenario.recovery)} annual recovery,
                restoring margin to {bestScenario.newMargin}%.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
