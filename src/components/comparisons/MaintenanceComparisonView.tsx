import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

type ScenarioKey =
  | "diagnostic"
  | "full_repair"
  | "delay_3"
  | "delay_6"
  | "do_nothing"
  | "new_machine"
  | "outsource"
  | "shutdown";

interface ScenarioData {
  name: string;
  cost: number;
  annualImpact: number;
  payback: string;
  risk: string;
  recommended: boolean;
}

interface MaintenanceComparisonViewProps {
  scenarios?: ScenarioKey[];
  highlightBest?: boolean;
}

const scenarioDatabase: Record<ScenarioKey, ScenarioData> = {
  diagnostic: {
    name: "Diagnostic Only",
    cost: 26000,
    annualImpact: 0,
    payback: "N/A",
    risk: "None",
    recommended: true,
  },
  full_repair: {
    name: "Full Repair",
    cost: 1861000,
    annualImpact: 2300000,
    payback: "9.7 months",
    risk: "Low",
    recommended: true,
  },
  delay_3: {
    name: "Delay 3 Months",
    cost: 2436000,
    annualImpact: -575000,
    payback: "N/A",
    risk: "Medium",
    recommended: false,
  },
  delay_6: {
    name: "Delay 6 Months",
    cost: 3011000,
    annualImpact: -1150000,
    payback: "N/A",
    risk: "High",
    recommended: false,
  },
  do_nothing: {
    name: "Do Nothing",
    cost: 8400000,
    annualImpact: -2800000,
    payback: "N/A",
    risk: "Critical",
    recommended: false,
  },
  new_machine: {
    name: "New Machine",
    cost: 33930000,
    annualImpact: 2600000,
    payback: "12.3 years",
    risk: "None",
    recommended: false,
  },
  outsource: {
    name: "Outsource",
    cost: 4044902,
    annualImpact: -4044902,
    payback: "N/A",
    risk: "Ongoing",
    recommended: false,
  },
  shutdown: {
    name: "Shutdown",
    cost: 33100000,
    annualImpact: -33100000,
    payback: "N/A",
    risk: "Terminal",
    recommended: false,
  },
};

export function MaintenanceComparisonView({
  scenarios = ["diagnostic", "full_repair", "do_nothing", "new_machine"],
  highlightBest = true,
}: MaintenanceComparisonViewProps) {
  const selectedScenarios = scenarios.map((key) => ({
    key,
    ...scenarioDatabase[key],
  }));

  // Find the best scenario (lowest cost with positive impact, or recommended)
  const bestScenario = selectedScenarios.find((s) => s.recommended);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Maintenance Options Comparison</h2>
          <p className="text-slate-400 mt-1">Side-by-side analysis of available options</p>
        </div>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          {selectedScenarios.length} Options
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
              {/* Cost */}
              <div>
                <span className="text-sm text-slate-400">Total Cost</span>
                <p
                  className={`text-2xl font-bold ${
                    scenario.cost < 2000000
                      ? "text-green-400"
                      : scenario.cost < 10000000
                        ? "text-amber-400"
                        : "text-red-400"
                  }`}
                >
                  {formatCurrency(scenario.cost)}
                </p>
              </div>

              {/* Annual Impact */}
              <div>
                <span className="text-sm text-slate-400">Annual Impact</span>
                <p
                  className={`text-xl font-bold ${
                    scenario.annualImpact > 0
                      ? "text-green-400"
                      : scenario.annualImpact === 0
                        ? "text-slate-400"
                        : "text-red-400"
                  }`}
                >
                  {scenario.annualImpact > 0 ? "+" : ""}
                  {scenario.annualImpact === 0
                    ? "Information"
                    : formatCurrency(scenario.annualImpact)}
                </p>
              </div>

              {/* Payback */}
              <div>
                <span className="text-sm text-slate-400">Payback Period</span>
                <p className="text-lg font-medium text-white">{scenario.payback}</p>
              </div>

              {/* Risk */}
              <div>
                <span className="text-sm text-slate-400">Risk Level</span>
                <span
                  className={`ml-2 px-2 py-0.5 text-xs font-medium rounded ${
                    scenario.risk === "None"
                      ? "bg-green-500/20 text-green-400"
                      : scenario.risk === "Low"
                        ? "bg-green-500/20 text-green-400"
                        : scenario.risk === "Medium"
                          ? "bg-amber-500/20 text-amber-400"
                          : scenario.risk === "High"
                            ? "bg-red-500/20 text-red-400"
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

      {/* Cost Comparison Bar Chart */}
      <Card>
        <CardHeader>Cost Comparison</CardHeader>
        <div className="mt-4 space-y-3">
          {selectedScenarios.map((scenario) => {
            const maxCost = Math.max(...selectedScenarios.map((s) => s.cost));
            const width = (scenario.cost / maxCost) * 100;

            return (
              <div key={scenario.key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{scenario.name}</span>
                  <span
                    className={`font-medium ${
                      scenario.recommended ? "text-green-400" : "text-white"
                    }`}
                  >
                    {formatCurrency(scenario.cost)}
                  </span>
                </div>
                <div className="h-6 bg-slate-700 rounded overflow-hidden">
                  <div
                    className={`h-full rounded ${
                      scenario.recommended
                        ? "bg-green-500"
                        : scenario.cost < 5000000
                          ? "bg-amber-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            );
          })}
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
              <h3 className="text-lg font-semibold text-green-400">Recommended Path</h3>
              <p className="text-slate-300">
                Start with <span className="text-white font-medium">diagnostic</span> (
                {formatCurrency(26000)}) to confirm diagnosis, then proceed with{" "}
                <span className="text-white font-medium">full repair</span> (
                {formatCurrency(1861000)}) for {formatCurrency(2300000)} annual savings.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
