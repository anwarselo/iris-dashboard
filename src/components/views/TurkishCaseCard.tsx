import { Card, CardHeader } from "../shared";

interface TurkishCaseCardProps {
  caseData?: {
    source: string;
    date: string;
    location: string;
    machine: string;
    symptoms: string[];
    diagnosis: string;
    result: string;
    matchConfidence: number;
  };
}

// Default case study data
const defaultCase = {
  source: "SMS Operators Forum",
  date: "March 2024",
  location: "Turkish Aluminum Extruder",
  machine: "SMS 3000-ton Horizontal Extrusion Press",
  symptoms: [
    "Efficiency stuck at 78-80% for 6 months",
    "All inspections passed",
    "No visible external leaks",
    "Pressure holds at standby",
    "Failure only occurs under load",
  ],
  diagnosis: "Internal seal degradation in main ram cylinder",
  result: "93% efficiency restored immediately after repair",
  matchConfidence: 87,
};

export function TurkishCaseCard({ caseData = defaultCase }: TurkishCaseCardProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">External Intelligence Match</h2>
          <p className="text-slate-400 mt-1">Similar case identified from industry sources</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm font-medium rounded-full">
            External Data
          </span>
        </div>
      </div>

      {/* Match Confidence Banner */}
      <Card glow="green">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400">Symptom Match Confidence</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-5xl font-bold text-green-400">
                {caseData.matchConfidence}%
              </span>
              <span className="text-lg text-slate-400">match</span>
            </div>
          </div>
          <div className="w-24 h-24 relative">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-700"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${caseData.matchConfidence * 2.51} 251`}
                className="text-green-400"
              />
            </svg>
          </div>
        </div>
      </Card>

      {/* Case Details */}
      <div className="grid grid-cols-2 gap-6">
        {/* Source Information */}
        <Card>
          <CardHeader>Case Source</CardHeader>
          <div className="space-y-3 mt-4">
            <div className="flex justify-between">
              <span className="text-slate-400">Source</span>
              <span className="text-white font-medium">{caseData.source}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Date</span>
              <span className="text-white font-medium">{caseData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Location</span>
              <span className="text-white font-medium">{caseData.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Machine</span>
              <span className="text-white font-medium">{caseData.machine}</span>
            </div>
          </div>
        </Card>

        {/* Diagnosis & Result */}
        <Card>
          <CardHeader>Resolution</CardHeader>
          <div className="space-y-4 mt-4">
            <div>
              <span className="text-sm text-slate-400">Diagnosis</span>
              <p className="text-white font-medium mt-1">{caseData.diagnosis}</p>
            </div>
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <span className="text-sm text-green-400">Result</span>
              <p className="text-white font-medium mt-1">{caseData.result}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Matching Symptoms */}
      <Card>
        <CardHeader>Matching Symptoms</CardHeader>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {caseData.symptoms.map((symptom, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg"
            >
              <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-4 h-4 text-green-400"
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
              <span className="text-slate-300 text-sm">{symptom}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Key Insight */}
      <Card glow="blue">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-blue-400"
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
            <h3 className="text-lg font-semibold text-blue-400">Critical Insight</h3>
            <p className="text-slate-300 mt-2">
              The Turkish case confirms: <span className="text-white font-medium">there is no external leakage</span>.
              Visual inspections see nothing. Pressure holds at standby.
            </p>
            <p className="text-slate-300 mt-2">
              The failure <span className="text-amber-400 font-medium">only occurs under load</span> —
              which is exactly when you need full power.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
