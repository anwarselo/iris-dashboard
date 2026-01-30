import { Card, CardHeader } from "../shared";

interface InterviewRequestCardProps {
  salesManager?: {
    name: string;
    title: string;
    topics: string[];
  };
  procurementManager?: {
    name: string;
    title: string;
    topics: string[];
  };
  estimatedTime?: string;
  status?: "pending" | "approved" | "in_progress" | "complete";
}

const defaultSalesManager = {
  name: "Sales Manager",
  title: "Head of Sales",
  topics: [
    "How discounts developed over time",
    "Payment terms extension history",
    "Price recovery attempts",
    "Realistic price adjustment targets",
    "Customer attrition risk",
  ],
};

const defaultProcurementManager = {
  name: "Procurement Manager",
  title: "Head of Procurement",
  topics: [
    "Nordic Greystone relationship",
    "Price increase response",
    "Alternative supplier options",
    "Competitive bidding hesitation",
    "Volume switching potential",
  ],
};

export function InterviewRequestCard({
  salesManager = defaultSalesManager,
  procurementManager = defaultProcurementManager,
  estimatedTime = "4 minutes",
  status = "pending",
}: InterviewRequestCardProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Interview Request</h2>
          <p className="text-slate-400 mt-1">
            Gathering context before the CEO meeting
          </p>
        </div>
        <div className="flex items-center gap-2">
          {status === "pending" && (
            <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full animate-pulse">
              Awaiting Approval
            </span>
          )}
          {status === "approved" && (
            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full">
              Approved
            </span>
          )}
          {status === "in_progress" && (
            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full animate-pulse">
              In Progress
            </span>
          )}
          {status === "complete" && (
            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full">
              Complete
            </span>
          )}
        </div>
      </div>

      {/* Time Estimate */}
      <Card glow="blue">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <span className="text-sm text-slate-400">Estimated Duration</span>
              <p className="text-xl font-semibold text-white">{estimatedTime}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">Interview Mode</span>
            <p className="text-white font-medium">Simultaneous (Split Screen)</p>
          </div>
        </div>
      </Card>

      {/* Interview Cards */}
      <div className="grid grid-cols-2 gap-6">
        {/* Sales Manager */}
        <Card>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-white text-xl font-bold">
              SM
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{salesManager.name}</h3>
              <p className="text-slate-400 text-sm">{salesManager.title}</p>
            </div>
          </div>

          <CardHeader>Topics to Discuss</CardHeader>
          <ul className="space-y-2 mt-3">
            {salesManager.topics.map((topic, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                <span className="text-slate-300 text-sm">{topic}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-slate-700">
            <span className="text-sm text-slate-400">Expected Outputs</span>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                Price Recovery %
              </span>
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                Payment Terms Target
              </span>
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                Attrition Estimate
              </span>
            </div>
          </div>
        </Card>

        {/* Procurement Manager */}
        <Card>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full flex items-center justify-center text-white text-xl font-bold">
              PM
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{procurementManager.name}</h3>
              <p className="text-slate-400 text-sm">{procurementManager.title}</p>
            </div>
          </div>

          <CardHeader>Topics to Discuss</CardHeader>
          <ul className="space-y-2 mt-3">
            {procurementManager.topics.map((topic, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                <span className="text-slate-300 text-sm">{topic}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-slate-700">
            <span className="text-sm text-slate-400">Expected Outputs</span>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                Supplier Discount %
              </span>
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                Volume to Switch
              </span>
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                Transition Weeks
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Rationale */}
      <Card>
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <p className="text-slate-300">
              "I have the numbers. But I don't have the full context. I recommend interviewing your
              Procurement Manager and your Sales Manager before your meeting with them."
            </p>
            <p className="text-slate-400 text-sm mt-2 italic">— Iris</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
