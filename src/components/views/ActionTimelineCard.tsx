import { Card, CardHeader } from "../shared";

type TimelineType = "maintenance" | "margin" | "combined";

interface TimelineStep {
  title: string;
  duration: string;
  description: string;
  status: "complete" | "current" | "upcoming";
}

interface ActionTimelineCardProps {
  type: TimelineType;
  currentStep?: number;
}

const maintenanceTimeline: TimelineStep[] = [
  {
    title: "CEO Approval",
    duration: "Today",
    description: "Diagnostic visit approved, budget pre-authorized (AED 26,000)",
    status: "complete",
  },
  {
    title: "Email Operations Manager",
    duration: "Immediate",
    description: "Iris sends recommendation with pre-approved budget",
    status: "current",
  },
  {
    title: "SMS Group Scheduling",
    duration: "1-2 days",
    description: "Operations Manager coordinates with SMS Group Field Service",
    status: "upcoming",
  },
  {
    title: "Diagnostic Visit",
    duration: "2-3 weeks",
    description: "SMS specialists inspect main ram cylinder under load conditions",
    status: "upcoming",
  },
  {
    title: "Report & Decision",
    duration: "1 day",
    description: "Diagnosis confirmed, full repair decision made",
    status: "upcoming",
  },
  {
    title: "Parts & Scheduling",
    duration: "1-2 weeks",
    description: "Order seals and components, schedule downtime window",
    status: "upcoming",
  },
  {
    title: "Repair Execution",
    duration: "3 weeks",
    description: "Replace seals, restore full hydraulic pressure",
    status: "upcoming",
  },
  {
    title: "Full Operation",
    duration: "Ongoing",
    description: "93% efficiency restored, AED 2.3M annual savings realized",
    status: "upcoming",
  },
];

const marginTimeline: TimelineStep[] = [
  {
    title: "CEO Approval",
    duration: "Today",
    description: "Interview authorization granted",
    status: "complete",
  },
  {
    title: "Manager Interviews",
    duration: "4 minutes",
    description: "Iris interviews Sales and Procurement managers simultaneously",
    status: "complete",
  },
  {
    title: "Synthesis & Analysis",
    duration: "Immediate",
    description: "Combine interview insights with data analysis",
    status: "current",
  },
  {
    title: "Meeting Scheduling",
    duration: "This week",
    description: "Schedule joint meeting with Sales and Procurement managers",
    status: "upcoming",
  },
  {
    title: "Strategy Meeting",
    duration: "1-2 hours",
    description: "CEO meets with managers, armed with full context",
    status: "upcoming",
  },
  {
    title: "Customer Outreach",
    duration: "2-4 weeks",
    description: "Sales team initiates price recovery conversations",
    status: "upcoming",
  },
  {
    title: "Supplier Negotiation",
    duration: "2-4 weeks",
    description: "Procurement runs competitive bid process",
    status: "upcoming",
  },
  {
    title: "Full Recovery",
    duration: "3-6 months",
    description: "AED 5.5M+ annual recovery, margin restored to 14%+",
    status: "upcoming",
  },
];

const combinedTimeline: TimelineStep[] = [
  {
    title: "Morning Briefing",
    duration: "Complete",
    description: "Two priority issues identified and analyzed",
    status: "complete",
  },
  {
    title: "Maintenance Decision",
    duration: "Complete",
    description: "Diagnostic approved, protecting AED 2.3M/year",
    status: "complete",
  },
  {
    title: "Margin Analysis",
    duration: "Complete",
    description: "12 accounts analyzed, 3 erosion factors identified",
    status: "complete",
  },
  {
    title: "Manager Interviews",
    duration: "Complete",
    description: "Both managers interviewed, key numbers captured",
    status: "complete",
  },
  {
    title: "Meeting Authorization",
    duration: "Current",
    description: "CEO to approve joint manager meeting",
    status: "current",
  },
  {
    title: "Emails Sent",
    duration: "Next",
    description: "Iris sends meeting invitations to managers",
    status: "upcoming",
  },
  {
    title: "Session Complete",
    duration: "Today",
    description: "Two decisions made, two actions in motion",
    status: "upcoming",
  },
];

const timelines: Record<TimelineType, TimelineStep[]> = {
  maintenance: maintenanceTimeline,
  margin: marginTimeline,
  combined: combinedTimeline,
};

const titles: Record<TimelineType, string> = {
  maintenance: "Maintenance Action Timeline",
  margin: "Margin Recovery Timeline",
  combined: "Workshop Session Timeline",
};

export function ActionTimelineCard({ type, currentStep }: ActionTimelineCardProps) {
  const steps = timelines[type];
  const title = titles[type];

  // Find current step if not provided
  const activeStep =
    currentStep ?? steps.findIndex((s) => s.status === "current");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <p className="text-slate-400 mt-1">Visual roadmap of what happens next</p>
        </div>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          {steps.filter((s) => s.status === "complete").length}/{steps.length} Complete
        </span>
      </div>

      {/* Timeline */}
      <Card>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-700" />

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => {
              const isComplete = step.status === "complete";
              const isCurrent = step.status === "current";
              const isUpcoming = step.status === "upcoming";

              return (
                <div key={index} className="relative pl-14">
                  {/* Circle indicator */}
                  <div
                    className={`absolute left-4 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isComplete
                        ? "bg-green-500 border-green-400"
                        : isCurrent
                          ? "bg-blue-500 border-blue-400 animate-pulse"
                          : "bg-slate-800 border-slate-600"
                    }`}
                  >
                    {isComplete && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                    {isCurrent && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>

                  {/* Content */}
                  <div
                    className={`p-4 rounded-lg ${
                      isCurrent
                        ? "bg-blue-500/10 border border-blue-500/30"
                        : isComplete
                          ? "bg-green-500/5 border border-green-500/20"
                          : "bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className={`font-semibold ${
                            isCurrent
                              ? "text-blue-400"
                              : isComplete
                                ? "text-green-400"
                                : "text-white"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="text-slate-400 text-sm mt-1">{step.description}</p>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded ${
                          isCurrent
                            ? "bg-blue-500/20 text-blue-400"
                            : isComplete
                              ? "bg-green-500/20 text-green-400"
                              : "bg-slate-700 text-slate-400"
                        }`}
                      >
                        {step.duration}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Progress Summary */}
      <Card>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Progress</span>
              <span className="text-white">
                {Math.round((steps.filter((s) => s.status === "complete").length / steps.length) * 100)}%
              </span>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    ((steps.filter((s) => s.status === "complete").length + 0.5) /
                      steps.length) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm text-slate-400">Current Step</span>
            <p className="text-white font-medium">
              {steps.find((s) => s.status === "current")?.title || "Complete"}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
