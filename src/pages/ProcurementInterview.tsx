import { useEffect, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const AGENT_ID = import.meta.env.VITE_PROCUREMENT_INTERVIEW_AGENT_ID || "agent_5601kg7tpz3wfx8bsydbn8kj8dk1";

export default function ProcurementInterview() {
  const [isReady, setIsReady] = useState(false);

  const session = useQuery(api.workshop.getSession, { sessionId: "demo-2026-02-11" });

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.onload = () => setIsReady(true);
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const transcript = session?.procurementTranscript || [];
  const isComplete = session?.procurementInterviewComplete ?? false;

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Procurement Manager Interview</h1>
            <p className="text-slate-400 mt-1">Gathering supplier and cost insights</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${
              isComplete ? "bg-green-500" : "bg-emerald-500 animate-pulse"
            }`} />
            <span className="text-sm text-slate-400">
              {isComplete ? "Complete" : "In Progress"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Voice Interface */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white mt-4">Procurement Manager</h2>
              <p className="text-slate-500 text-sm">Volunteer role-play</p>
            </div>

            {/* ElevenLabs Widget */}
            <div className="flex justify-center">
              {isReady ? (
                <elevenlabs-convai agent-id={AGENT_ID}></elevenlabs-convai>
              ) : (
                <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl text-center w-full">
                  <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-slate-400">Loading voice interface...</p>
                </div>
              )}
            </div>

            {/* Prompt Card */}
            <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
              <h3 className="text-sm font-medium text-green-400 mb-3">Questions to expect:</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• How did the Nordic Greystone relationship develop?</li>
                <li>• Why didn't we challenge price increases?</li>
                <li>• What discount could alternatives offer?</li>
                <li>• How long to qualify a new supplier?</li>
              </ul>
            </div>
          </div>

          {/* Transcript */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-medium text-white mb-4">Live Transcript</h3>
            <div className="h-96 overflow-y-auto space-y-3">
              {transcript.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span>Waiting for conversation...</span>
                  </div>
                </div>
              ) : (
                transcript.map((line: { speaker: string; text: string }, index: number) => (
                  <div key={index} className="py-2 border-b border-slate-700/50">
                    <span className={`font-medium ${line.speaker === "Iris" ? "text-iris-400" : "text-green-400"}`}>
                      {line.speaker}:
                    </span>
                    <p className="text-slate-300 mt-1">{line.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <a href="/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 text-sm">
            Open Dashboard →
          </a>
          <span className="text-slate-600">|</span>
          <span className="text-xs text-slate-600">Agent: {AGENT_ID}</span>
        </div>
      </div>
    </div>
  );
}
