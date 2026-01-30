import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface SkipDiagnosticCardProps {
  data?: {
    diagnosticCost: number;
    expectedCostWithoutDiagnostic: number;
    wrongDiagnosisRisk: number;
    costIfWrong: number;
    diagnosticROI: string;
  };
}

const defaultData = {
  diagnosticCost: 26000,
  expectedCostWithoutDiagnostic: 1984500,
  wrongDiagnosisRisk: 13,
  costIfWrong: 785000,
  diagnosticROI: "13:1",
};

export function SkipDiagnosticCard({ data = defaultData }: SkipDiagnosticCardProps) {
  return (
    <Card glow="red">
      <div className="flex items-start justify-between mb-4">
        <CardHeader>Skip Diagnostic</CardHeader>
        <span className="px-3 py-1 bg-red-500/20 text-red-400 text-sm font-medium rounded-full">
          Not Recommended
        </span>
      </div>

      <p className="text-slate-300 mb-6">
        Proceeding directly to repair without diagnostic confirmation introduces significant
        financial risk and uncertainty.
      </p>

      {/* Risk Analysis */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <Metric
              value={formatCurrency(data.expectedCostWithoutDiagnostic)}
              label="Expected Cost Without Diagnostic"
              size="md"
              color="amber"
            />
          </div>

          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <Metric
              value={`${data.wrongDiagnosisRisk}%`}
              label="Wrong Diagnosis Risk"
              size="md"
              color="red"
            />
            <p className="text-sm text-slate-400 mt-2">
              13% chance the problem is not internal seals
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <Metric
              value={formatCurrency(data.costIfWrong)}
              label="Additional Cost If Wrong"
              size="md"
              color="red"
            />
            <p className="text-sm text-slate-400 mt-2">
              Parts ordered for wrong repair + correct parts
            </p>
          </div>

          <div className="p-4 bg-slate-800/50 rounded-lg">
            <Metric
              value={data.diagnosticROI}
              label="Diagnostic ROI"
              size="md"
              color="green"
            />
            <p className="text-sm text-slate-400 mt-2">
              {formatCurrency(data.diagnosticCost)} investment protects against{" "}
              {formatCurrency(data.costIfWrong)} risk
            </p>
          </div>
        </div>
      </div>

      {/* Warning Box */}
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
        <div className="flex items-start gap-3">
          <svg
            className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5"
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
            <h4 className="text-red-400 font-medium">Risk Assessment</h4>
            <ul className="mt-2 space-y-1 text-slate-300 text-sm">
              <li>
                • Expected value of diagnostic:{" "}
                <span className="text-green-400">
                  {formatCurrency(data.wrongDiagnosisRisk * data.costIfWrong / 100)}
                </span>{" "}
                in avoided waste
              </li>
              <li>
                • Diagnostic cost:{" "}
                <span className="text-white">{formatCurrency(data.diagnosticCost)}</span>
              </li>
              <li>
                • Net benefit ratio: <span className="text-green-400">{data.diagnosticROI}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="text-red-400 font-medium">Recommendation:</span> The diagnostic provides
          certainty at minimal cost. Skipping it gambles {formatCurrency(data.costIfWrong)} to
          save {formatCurrency(data.diagnosticCost)}.
        </p>
      </div>
    </Card>
  );
}
