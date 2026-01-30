import { useEffect, useState } from "react";

const AGENT_ID = import.meta.env.VITE_IRIS_PART1_AGENT_ID || "agent_9901kg7tna5neqj8e2b93bs96exd";

export default function IrisPart1() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Load ElevenLabs widget script
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.onload = () => setIsReady(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-iris-900/20 to-slate-900 p-8">
      {/* Iris Avatar */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-iris-500 to-purple-600 flex items-center justify-center shadow-lg shadow-iris-500/20">
          <span className="text-5xl font-bold text-white">I</span>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-white mb-2">Iris Part 1</h1>
      <p className="text-slate-400 mb-8">Morning Briefing & Maintenance Scenario</p>

      {/* ElevenLabs Widget */}
      <div className="w-full max-w-md">
        {isReady ? (
          <div className="flex justify-center">
            <elevenlabs-convai agent-id={AGENT_ID}></elevenlabs-convai>
          </div>
        ) : (
          <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl text-center">
            <div className="w-8 h-8 border-4 border-iris-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-400">Loading voice interface...</p>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-8 text-center max-w-lg bg-slate-800/30 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-4">Workshop Flow</h3>
        <ol className="space-y-2 text-slate-400 text-sm text-left">
          <li>1. Anwar: "We're starting the workshop now"</li>
          <li>2. CEO volunteer: "Good morning Iris, what's on my agenda?"</li>
          <li>3. Iris presents two priority items</li>
          <li>4. CEO: "Let's start with maintenance"</li>
          <li>5. Iris shows machine images and data</li>
          <li>6. CEO: "Let's look at the second issue"</li>
          <li>7. Iris explains margin erosion</li>
          <li>8. CEO approves interviews → <strong>End Part 1</strong></li>
        </ol>
      </div>

      {/* Dashboard Link */}
      <div className="mt-8 flex gap-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-iris-400 hover:text-iris-300 text-sm"
        >
          Open Dashboard →
        </a>
        <span className="text-slate-600">|</span>
        <span className="text-xs text-slate-600">Agent: {AGENT_ID}</span>
      </div>
    </div>
  );
}
