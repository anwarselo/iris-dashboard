import { useEffect, useState } from "react";

const AGENT_ID = import.meta.env.VITE_IRIS_PART2_AGENT_ID || "agent_3601kg7tnc98e3ganmnks67b4vbv";

export default function IrisPart2() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.onload = () => setIsReady(true);
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-8">
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-iris-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <span className="text-5xl font-bold text-white">I</span>
        </div>
      </div>

      <h1 className="text-3xl font-bold text-white mb-2">Iris Part 2</h1>
      <p className="text-slate-400 mb-8">Synthesis, What-Ifs & Decisions</p>

      <div className="w-full max-w-md">
        {isReady ? (
          <div className="flex justify-center">
            <elevenlabs-convai agent-id={AGENT_ID}></elevenlabs-convai>
          </div>
        ) : (
          <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl text-center">
            <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-400">Loading voice interface...</p>
          </div>
        )}
      </div>

      <div className="mt-8 text-center max-w-lg bg-slate-800/30 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-4">Workshop Flow</h3>
        <ol className="space-y-2 text-slate-400 text-sm text-left">
          <li>1. Anwar: "Iris, the interviews are complete"</li>
          <li>2. Iris synthesizes both interviews</li>
          <li>3. Iris shows recovery calculator</li>
          <li>4. Audience asks what-if questions</li>
          <li>5. CEO makes decisions</li>
          <li>6. Iris drafts and sends emails</li>
          <li>7. Iris delivers closing summary</li>
        </ol>
      </div>

      <div className="mt-8 flex gap-4">
        <a href="/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 text-sm">
          Open Dashboard →
        </a>
        <span className="text-slate-600">|</span>
        <span className="text-xs text-slate-600">Agent: {AGENT_ID}</span>
      </div>
    </div>
  );
}
