import { useWorkshop } from "../hooks/useWorkshop";
import { MorningBriefingView } from "../components/views/MorningBriefingView";
import { MaintenanceView } from "../components/views/MaintenanceView";
import { MarginView } from "../components/views/MarginView";
import { InterviewView } from "../components/views/InterviewView";
import { SynthesisView } from "../components/views/SynthesisView";
import { RecoveryCalculatorView } from "../components/views/RecoveryCalculatorView";
import { EmailView } from "../components/views/EmailView";
import { SummaryView } from "../components/views/SummaryView";
import { ImageView } from "../components/views/ImageView";

export default function Dashboard() {
  const { session, maintenance, margin, interviewInputs, calculatedOutputs, emails, isLoading } =
    useWorkshop();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-iris-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading workshop data...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-white mb-4">Workshop Not Initialized</h1>
          <p className="text-slate-400 mb-6">
            The workshop session has not been started yet. Please start the workshop using the Iris
            voice agent.
          </p>
          <p className="text-sm text-slate-500">Session ID: demo-2026-02-11</p>
        </div>
      </div>
    );
  }

  const currentView = session.currentView;

  const renderView = () => {
    switch (currentView) {
      case "morning_briefing":
        return <MorningBriefingView session={session} />;

      case "maintenance":
        return <MaintenanceView session={session} maintenance={maintenance} />;

      case "margin":
        return (
          <MarginView
            session={session}
            margin={margin}
            interviewInputs={interviewInputs}
            calculatedOutputs={calculatedOutputs}
          />
        );

      case "interview":
        return <InterviewView session={session} />;

      case "synthesis":
        return (
          <SynthesisView
            session={session}
            interviewInputs={interviewInputs}
            calculatedOutputs={calculatedOutputs}
          />
        );

      case "recovery_calculator":
        return (
          <RecoveryCalculatorView
            session={session}
            margin={margin}
            interviewInputs={interviewInputs}
            calculatedOutputs={calculatedOutputs}
          />
        );

      case "email":
        return <EmailView session={session} emails={emails} />;

      case "summary":
        return (
          <SummaryView
            session={session}
            maintenance={maintenance}
            margin={margin}
            calculatedOutputs={calculatedOutputs}
          />
        );

      case "image":
        return <ImageView session={session} />;

      default:
        return <MorningBriefingView session={session} />;
    }
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Iris Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">
              Pacific Horizon Industrial Group — Executive Brief
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">
              Phase: <span className="text-slate-300">{session.phase ?? "act1"}</span>
            </span>
            <span className="text-sm text-slate-500">
              View: <span className="text-slate-300">{currentView}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{renderView()}</main>
    </div>
  );
}
