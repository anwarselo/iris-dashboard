import { Card, CardHeader, PriorityCard } from "../shared";

interface MorningBriefingViewProps {
  session: {
    maintenanceStatus: string;
    maintenanceLabel?: string;
    marginStatus: string;
    marginLabel?: string;
  };
}

export function MorningBriefingView({ session }: MorningBriefingViewProps) {
  const maintenanceStatus = session.maintenanceStatus as "amber" | "red" | "blue" | "green";
  const marginStatus = session.marginStatus as "amber" | "red" | "blue" | "green";

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">Good Morning</h1>
        <p className="text-xl text-slate-400">
          Wednesday, February 11, 2026
        </p>
      </div>

      {/* Priority Cards */}
      <Card>
        <CardHeader>Today's Priorities</CardHeader>
        <div className="space-y-4">
          <PriorityCard
            status={maintenanceStatus}
            title="Equipment Maintenance"
            label={session.maintenanceLabel || "SMS 3000 Press — 80% Efficiency"}
            icon={
              <svg
                className="w-5 h-5 text-amber-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            }
          />

          <PriorityCard
            status={marginStatus}
            title="Margin Performance"
            label={session.marginLabel || "12 Accounts Below Target Margin"}
            icon={
              <svg
                className="w-5 h-5 text-amber-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            }
          />
        </div>
      </Card>

      {/* Company Overview */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">AED 152M</div>
            <div className="text-sm text-slate-400 mt-1">Annual Revenue</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">340</div>
            <div className="text-sm text-slate-400 mt-1">Employees</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">3</div>
            <div className="text-sm text-slate-400 mt-1">Manufacturing Facilities</div>
          </div>
        </Card>
      </div>

      {/* Iris Indicator */}
      <div className="text-center py-8">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-iris-600/20 border border-iris-500/30 rounded-full">
          <div className="w-3 h-3 bg-iris-500 rounded-full animate-pulse" />
          <span className="text-iris-300 font-medium">Iris is listening...</span>
        </div>
      </div>
    </div>
  );
}
