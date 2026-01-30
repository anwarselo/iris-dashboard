import { Card, CardHeader } from "../shared";

interface InspectionRecord {
  date: string;
  type: string;
  result: "passed" | "failed" | "warning";
  notes?: string;
}

interface MaintenanceHistoryCardProps {
  inspections?: InspectionRecord[];
  highlightParadox?: boolean;
}

// Default inspection history - all PASSED (the paradox)
const defaultInspections: InspectionRecord[] = [
  { date: "Oct 2017", type: "Initial Commissioning", result: "passed", notes: "Baseline established at 97% efficiency" },
  { date: "Jan 2018", type: "Quarterly Inspection", result: "passed" },
  { date: "Apr 2018", type: "Quarterly Inspection", result: "passed" },
  { date: "Jul 2018", type: "Quarterly Inspection", result: "passed" },
  { date: "Oct 2018", type: "Annual Service", result: "passed", notes: "All parameters within specification" },
  { date: "Jan 2019", type: "Quarterly Inspection", result: "passed" },
  { date: "Oct 2019", type: "Annual Service", result: "passed" },
  { date: "Oct 2020", type: "Annual Service", result: "passed" },
  { date: "Oct 2021", type: "Annual Service", result: "passed" },
  { date: "Oct 2022", type: "Annual Service", result: "passed" },
  { date: "Oct 2023", type: "Annual Service", result: "passed" },
  { date: "Oct 2024", type: "Annual Service", result: "passed" },
  { date: "Oct 2025", type: "Annual Service", result: "passed", notes: "All systems operating within specification" },
  { date: "Jan 2026", type: "Monthly Check", result: "passed", notes: "All parameters normal" },
];

export function MaintenanceHistoryCard({
  inspections = defaultInspections,
  highlightParadox = true,
}: MaintenanceHistoryCardProps) {
  const passedCount = inspections.filter((i) => i.result === "passed").length;
  const totalCount = inspections.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Maintenance History</h2>
          <p className="text-slate-400 mt-1">ABM-PP-001 — SMS 3000-ton Press</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full">
            {passedCount}/{totalCount} Passed
          </span>
        </div>
      </div>

      {/* Paradox Callout */}
      {highlightParadox && (
        <Card glow="amber">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg
                className="w-6 h-6 text-amber-400"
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
            <div>
              <h3 className="text-lg font-semibold text-amber-400">The Paradox</h3>
              <p className="text-slate-300 mt-1">
                All {passedCount} inspections <span className="text-green-400 font-medium">PASSED</span>
              </p>
              <p className="text-slate-400 mt-2">
                Yet efficiency dropped from <span className="text-white font-medium">97%</span> to{" "}
                <span className="text-red-400 font-medium">80%</span>
              </p>
              <p className="text-sm text-slate-500 mt-2">
                Standard maintenance protocols cannot detect this type of failure.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Timeline */}
      <Card>
        <CardHeader>Inspection Timeline</CardHeader>
        <div className="relative mt-4">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700" />

          {/* Inspection entries */}
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {inspections.map((inspection, index) => (
              <div key={index} className="relative pl-10">
                {/* Timeline dot */}
                <div
                  className={`absolute left-2.5 w-3 h-3 rounded-full border-2 ${
                    inspection.result === "passed"
                      ? "bg-green-500 border-green-400"
                      : inspection.result === "warning"
                        ? "bg-amber-500 border-amber-400"
                        : "bg-red-500 border-red-400"
                  }`}
                />

                {/* Entry content */}
                <div className="p-3 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-slate-400">{inspection.date}</span>
                      <span className="text-white font-medium">{inspection.type}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded ${
                        inspection.result === "passed"
                          ? "bg-green-500/20 text-green-400"
                          : inspection.result === "warning"
                            ? "bg-amber-500/20 text-amber-400"
                            : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {inspection.result.toUpperCase()}
                    </span>
                  </div>
                  {inspection.notes && (
                    <p className="text-sm text-slate-500 mt-1">{inspection.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
