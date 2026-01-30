import { Card, CardHeader, StatusBadge } from "../shared";

interface InterviewViewProps {
  session: {
    interviewMode?: boolean;
    salesInterviewActive?: boolean;
    salesInterviewComplete?: boolean;
    procurementInterviewActive?: boolean;
    procurementInterviewComplete?: boolean;
    salesTranscript?: Array<{ speaker: string; text: string; timestamp: number }>;
    procurementTranscript?: Array<{ speaker: string; text: string; timestamp: number }>;
  };
}

export function InterviewView({ session }: InterviewViewProps) {
  const salesTranscript = session.salesTranscript || [];
  const procurementTranscript = session.procurementTranscript || [];
  const salesActive = session.salesInterviewActive ?? false;
  const salesComplete = session.salesInterviewComplete ?? false;
  const procurementActive = session.procurementInterviewActive ?? false;
  const procurementComplete = session.procurementInterviewComplete ?? false;

  const getStatus = (active: boolean, complete: boolean): "amber" | "green" | "blue" => {
    if (complete) return "green";
    if (active) return "blue";
    return "amber";
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Manager Interviews</h2>
        <p className="text-slate-400 mt-1">
          Live interview sessions with Sales and Procurement managers
        </p>
      </div>

      {/* Split Screen Layout */}
      <div className="grid grid-cols-2 gap-6 h-[calc(100vh-280px)]">
        {/* Sales Interview */}
        <Card className="flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <CardHeader className="mb-0">Sales Manager</CardHeader>
            <StatusBadge status={getStatus(salesActive, salesComplete)}>
              {salesComplete ? "Complete" : salesActive ? "In Progress" : "Waiting"}
            </StatusBadge>
          </div>

          {/* Transcript */}
          <div className="flex-1 overflow-y-auto space-y-3">
            {salesTranscript.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                {salesActive ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <span>Interview in progress...</span>
                  </div>
                ) : (
                  <span>Waiting for interview to begin</span>
                )}
              </div>
            ) : (
              salesTranscript.map((line, index) => (
                <div key={index} className="transcript-line">
                  <div className="flex items-baseline justify-between">
                    <span className="transcript-speaker">{line.speaker}</span>
                    <span className="text-xs text-slate-500">{formatTime(line.timestamp)}</span>
                  </div>
                  <p className="transcript-text">{line.text}</p>
                </div>
              ))
            )}
          </div>

          {/* Live Indicator */}
          {salesActive && !salesComplete && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <div className="flex items-center gap-2 text-blue-400">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span className="text-sm">Recording...</span>
              </div>
            </div>
          )}
        </Card>

        {/* Procurement Interview */}
        <Card className="flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <CardHeader className="mb-0">Procurement Manager</CardHeader>
            <StatusBadge status={getStatus(procurementActive, procurementComplete)}>
              {procurementComplete ? "Complete" : procurementActive ? "In Progress" : "Waiting"}
            </StatusBadge>
          </div>

          {/* Transcript */}
          <div className="flex-1 overflow-y-auto space-y-3">
            {procurementTranscript.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                {procurementActive ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <span>Interview in progress...</span>
                  </div>
                ) : (
                  <span>Waiting for interview to begin</span>
                )}
              </div>
            ) : (
              procurementTranscript.map((line, index) => (
                <div key={index} className="transcript-line">
                  <div className="flex items-baseline justify-between">
                    <span className="transcript-speaker">{line.speaker}</span>
                    <span className="text-xs text-slate-500">{formatTime(line.timestamp)}</span>
                  </div>
                  <p className="transcript-text">{line.text}</p>
                </div>
              ))
            )}
          </div>

          {/* Live Indicator */}
          {procurementActive && !procurementComplete && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <div className="flex items-center gap-2 text-blue-400">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span className="text-sm">Recording...</span>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
