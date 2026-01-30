import { Card, CardHeader } from "../shared";
import { formatCurrency } from "../../lib/utils";

type ViewType = "maintenance" | "margin";

interface MaintenanceScenario {
  name: string;
  color: string;
  year1: number;
  year2: number;
  year3: number;
}

interface MarginScenario {
  name: string;
  color: string;
  year1: number;
  year2: number;
  year3: number;
}

interface ScenarioGraphViewProps {
  type: ViewType;
  scenarios?: string[];
}

const maintenanceScenarios: Record<string, MaintenanceScenario> = {
  repair: {
    name: "Full Repair",
    color: "#22c55e",
    year1: -1861000,
    year2: 2300000,
    year3: 2300000,
  },
  do_nothing: {
    name: "Do Nothing",
    color: "#ef4444",
    year1: -2300000,
    year2: -2800000,
    year3: -3300000,
  },
  delay_3: {
    name: "Delay 3mo",
    color: "#f59e0b",
    year1: -2436000,
    year2: 2300000,
    year3: 2300000,
  },
  new_machine: {
    name: "New Machine",
    color: "#6366f1",
    year1: -33930000,
    year2: 2600000,
    year3: 2600000,
  },
};

const marginScenarios: Record<string, MarginScenario> = {
  full_recovery: {
    name: "Full Recovery",
    color: "#22c55e",
    year1: 5546074,
    year2: 5546074,
    year3: 5546074,
  },
  no_price: {
    name: "No Price Recovery",
    color: "#f59e0b",
    year1: 1920074,
    year2: 1920074,
    year3: 1920074,
  },
  do_nothing: {
    name: "Do Nothing",
    color: "#ef4444",
    year1: 0,
    year2: -518000,
    year3: -1036000,
  },
  terms_only: {
    name: "Terms Only",
    color: "#6366f1",
    year1: 420074,
    year2: 420074,
    year3: 420074,
  },
};

export function ScenarioGraphView({
  type,
  scenarios = type === "maintenance"
    ? ["repair", "do_nothing", "delay_3"]
    : ["full_recovery", "no_price", "do_nothing"],
}: ScenarioGraphViewProps) {
  const database = type === "maintenance" ? maintenanceScenarios : marginScenarios;
  const selectedScenarios = scenarios
    .map((key) => ({ key, ...database[key] }))
    .filter(Boolean);

  // Calculate cumulative values
  const getCumulative = (scenario: (typeof selectedScenarios)[0]) => {
    return [
      scenario.year1,
      scenario.year1 + scenario.year2,
      scenario.year1 + scenario.year2 + scenario.year3,
    ];
  };

  // Find min/max for scaling
  const allValues = selectedScenarios.flatMap(getCumulative);
  const minValue = Math.min(...allValues);
  const maxValue = Math.max(...allValues);
  const range = maxValue - minValue || 1;

  // SVG dimensions
  const width = 800;
  const height = 300;
  const padding = { top: 40, right: 100, bottom: 40, left: 80 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scale functions
  const xScale = (index: number) => padding.left + (index / 2) * chartWidth;
  const yScale = (value: number) =>
    padding.top + ((maxValue - value) / range) * chartHeight;

  // Generate path for each scenario
  const generatePath = (scenario: (typeof selectedScenarios)[0]) => {
    const cumulative = getCumulative(scenario);
    return cumulative
      .map((value, index) => `${index === 0 ? "M" : "L"} ${xScale(index)} ${yScale(value)}`)
      .join(" ");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            3-Year {type === "maintenance" ? "Cost" : "Recovery"} Projection
          </h2>
          <p className="text-slate-400 mt-1">
            Cumulative {type === "maintenance" ? "cost/savings" : "margin recovery"} over 3 years
          </p>
        </div>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>Cumulative Impact by Scenario</CardHeader>
        <div className="mt-4">
          <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((i) => {
              const y = padding.top + (i / 4) * chartHeight;
              const value = maxValue - (i / 4) * range;
              return (
                <g key={i}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    className="text-slate-400"
                  />
                  <text
                    x={padding.left - 10}
                    y={y}
                    textAnchor="end"
                    dominantBaseline="middle"
                    className="fill-slate-400 text-xs"
                  >
                    {formatCurrency(value)}
                  </text>
                </g>
              );
            })}

            {/* Zero line */}
            {minValue < 0 && maxValue > 0 && (
              <line
                x1={padding.left}
                y1={yScale(0)}
                x2={width - padding.right}
                y2={yScale(0)}
                stroke="currentColor"
                strokeWidth={2}
                className="text-slate-500"
              />
            )}

            {/* X-axis labels */}
            {["Year 1", "Year 2", "Year 3"].map((label, i) => (
              <text
                key={i}
                x={xScale(i)}
                y={height - 10}
                textAnchor="middle"
                className="fill-slate-400 text-sm"
              >
                {label}
              </text>
            ))}

            {/* Scenario lines */}
            {selectedScenarios.map((scenario) => (
              <g key={scenario.key}>
                <path
                  d={generatePath(scenario)}
                  fill="none"
                  stroke={scenario.color}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Data points */}
                {getCumulative(scenario).map((value, i) => (
                  <circle key={i} cx={xScale(i)} cy={yScale(value)} r={5} fill={scenario.color} />
                ))}
              </g>
            ))}

            {/* Legend */}
            {selectedScenarios.map((scenario, i) => (
              <g key={scenario.key} transform={`translate(${width - padding.right + 10}, ${50 + i * 25})`}>
                <rect width={16} height={3} fill={scenario.color} y={5} />
                <text x={22} y={10} className="fill-slate-300 text-xs">
                  {scenario.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </Card>

      {/* Summary Table */}
      <Card>
        <CardHeader>3-Year Summary</CardHeader>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-2 px-3 text-slate-400 font-medium">Scenario</th>
                <th className="text-right py-2 px-3 text-slate-400 font-medium">Year 1</th>
                <th className="text-right py-2 px-3 text-slate-400 font-medium">Year 2</th>
                <th className="text-right py-2 px-3 text-slate-400 font-medium">Year 3</th>
                <th className="text-right py-2 px-3 text-slate-400 font-medium">3-Year Total</th>
              </tr>
            </thead>
            <tbody>
              {selectedScenarios.map((scenario) => {
                const total = scenario.year1 + scenario.year2 + scenario.year3;
                return (
                  <tr key={scenario.key} className="border-b border-slate-800">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: scenario.color }}
                        />
                        <span className="text-white">{scenario.name}</span>
                      </div>
                    </td>
                    <td
                      className={`text-right py-3 px-3 font-medium ${
                        scenario.year1 >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {formatCurrency(scenario.year1)}
                    </td>
                    <td
                      className={`text-right py-3 px-3 font-medium ${
                        scenario.year2 >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {formatCurrency(scenario.year2)}
                    </td>
                    <td
                      className={`text-right py-3 px-3 font-medium ${
                        scenario.year3 >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {formatCurrency(scenario.year3)}
                    </td>
                    <td
                      className={`text-right py-3 px-3 font-bold ${
                        total >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {formatCurrency(total)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Key Insight */}
      <Card glow="blue">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-blue-400 font-semibold">Key Insight</h4>
            <p className="text-slate-300 mt-1">
              {type === "maintenance"
                ? "The repair option shows negative cash flow in Year 1 (investment) but generates positive returns in Years 2-3, resulting in the best 3-year outcome."
                : "Full recovery maintains the highest margin trajectory. Every year of inaction compounds the gap between current performance and potential."}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
