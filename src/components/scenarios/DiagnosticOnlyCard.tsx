import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface DiagnosticOnlyCardProps {
  data?: {
    cost: number;
    timeline: string;
    risk: string;
    confidence: number;
    description: string;
  };
  isRecommended?: boolean;
}

const defaultData = {
  cost: 26000,
  timeline: "2-3 weeks",
  risk: "None",
  confidence: 87,
  description:
    "SMS Group Field Service from Düsseldorf will perform a specialized diagnostic inspection to confirm internal seal degradation hypothesis.",
};

export function DiagnosticOnlyCard({
  data = defaultData,
  isRecommended = true,
}: DiagnosticOnlyCardProps) {
  return (
    <Card glow={isRecommended ? "green" : undefined}>
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Diagnostic Only</CardHeader>
        {isRecommended && (
          <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full">
            Recommended First Step
          </span>
        )}
      </div>

      <p className="text-slate-300 mb-6">{data.description}</p>

      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <Metric
            value={formatCurrency(data.cost)}
            label="Investment"
            size="md"
            color="green"
          />
        </div>

        <div className="p-4 bg-slate-800/50 rounded-lg">
          <Metric value={data.timeline} label="Timeline" size="md" />
        </div>

        <div className="p-4 bg-slate-800/50 rounded-lg">
          <Metric value={data.risk} label="Risk" size="md" color="green" />
        </div>

        <div className="p-4 bg-slate-800/50 rounded-lg">
          <Metric
            value={`${data.confidence}%`}
            label="Confidence"
            size="md"
            color="blue"
          />
        </div>
      </div>

      {/* What This Achieves */}
      <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
        <h4 className="text-green-400 font-medium mb-2">What This Achieves</h4>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0"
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
            Confirms or rules out internal seal degradation hypothesis
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0"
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
            Provides exact repair requirements and costs
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0"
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
            Zero operational disruption during diagnostic
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0"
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
            Enables informed decision on full repair
          </li>
        </ul>
      </div>
    </Card>
  );
}
