import { useState } from "react";

// HTTP routes use .convex.site, not .convex.cloud
const CONVEX_URL = import.meta.env.VITE_CONVEX_URL.replace('.convex.cloud', '.convex.site');
const SESSION_ID = "demo-2026-02-11";

interface ButtonConfig {
  label: string;
  endpoint: string;
  payload?: Record<string, unknown>;
  color?: string;
}

interface SectionConfig {
  title: string;
  color: string;
  buttons: ButtonConfig[];
}

const sections: SectionConfig[] = [
  {
    title: "Workshop Control",
    color: "bg-purple-600 hover:bg-purple-700",
    buttons: [
      { label: "Start Workshop", endpoint: "/iris/startWorkshop" },
      { label: "Reset Session", endpoint: "/iris/reset" },
      { label: "Get State", endpoint: "/iris/getState" },
    ],
  },
  {
    title: "Main Views",
    color: "bg-blue-600 hover:bg-blue-700",
    buttons: [
      { label: "Morning Briefing", endpoint: "/iris/showMorningBriefing" },
      { label: "Maintenance Overview", endpoint: "/iris/showMaintenance" },
      { label: "Margin Overview", endpoint: "/iris/showMarginOverview" },
      { label: "Final Summary", endpoint: "/iris/showFinalSummary" },
    ],
  },
  {
    title: "Maintenance Context Cards",
    color: "bg-amber-600 hover:bg-amber-700",
    buttons: [
      { label: "Asset Card", endpoint: "/iris/showAssetCard" },
      { label: "Maintenance History", endpoint: "/iris/showMaintenanceHistory" },
      { label: "Turkish Case Study", endpoint: "/iris/showTurkishCase" },
      { label: "Efficiency Trend", endpoint: "/iris/showEfficiencyTrend" },
      { label: "Maintenance ROI", endpoint: "/iris/showMaintenanceROI" },
    ],
  },
  {
    title: "Maintenance Images",
    color: "bg-teal-600 hover:bg-teal-700",
    buttons: [
      { label: "Machine Wide", endpoint: "/iris/showMaintenanceImage", payload: { imageId: "machine_wide", caption: "SMS 3000-ton Press" } },
      { label: "Machine Closeup", endpoint: "/iris/showMaintenanceImage", payload: { imageId: "machine_closeup", caption: "Main Ram Cylinder" } },
      { label: "Seal Diagram", endpoint: "/iris/showMaintenanceImage", payload: { imageId: "seal_diagram", caption: "Healthy vs Degraded Seal" } },
      { label: "Failure Point", endpoint: "/iris/showMaintenanceImage", payload: { imageId: "failure_point", caption: "Internal Seal Degradation" } },
    ],
  },
  {
    title: "Maintenance Scenarios",
    color: "bg-orange-600 hover:bg-orange-700",
    buttons: [
      { label: "Diagnostic Only", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "diagnostic" } },
      { label: "Full Repair", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "full_repair" } },
      { label: "Skip Diagnostic", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "skip_diagnostic" } },
      { label: "Delay 3 Months", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "delay_3" } },
      { label: "Delay 6 Months", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "delay_6" } },
      { label: "Do Nothing", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "do_nothing" } },
      { label: "New Machine", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "new_machine" } },
      { label: "Outsource", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "outsource" } },
      { label: "Shutdown", endpoint: "/iris/showMaintenanceScenario", payload: { scenario: "shutdown" } },
    ],
  },
  {
    title: "Maintenance Analysis",
    color: "bg-red-600 hover:bg-red-700",
    buttons: [
      { label: "Comparison View", endpoint: "/iris/showMaintenanceComparison" },
      { label: "Scenario Graph", endpoint: "/iris/showScenarioGraph", payload: { type: "maintenance" } },
      { label: "Timeline", endpoint: "/iris/showTimeline", payload: { type: "maintenance" } },
      { label: "Decision Confirmed", endpoint: "/iris/showDecisionConfirmation", payload: { decisionType: "maintenance" } },
    ],
  },
  {
    title: "Margin Context Cards",
    color: "bg-green-600 hover:bg-green-700",
    buttons: [
      { label: "Revenue vs Margin Chart", endpoint: "/iris/showRevenueMarginChart" },
      { label: "Customer Heatmap", endpoint: "/iris/showCustomerHeatmap" },
      { label: "Erosion Breakdown", endpoint: "/iris/showErosionBreakdown" },
      { label: "Interview Request", endpoint: "/iris/showInterviewRequest" },
    ],
  },
  {
    title: "Margin Scenarios",
    color: "bg-emerald-600 hover:bg-emerald-700",
    buttons: [
      { label: "No Price Recovery", endpoint: "/iris/showMarginScenario", payload: { scenario: "no_price" } },
      { label: "No Supplier Savings", endpoint: "/iris/showMarginScenario", payload: { scenario: "no_supplier" } },
      { label: "Customers Leave", endpoint: "/iris/showMarginScenario", payload: { scenario: "customers_leave" } },
      { label: "Price Target (7%)", endpoint: "/iris/showMarginScenario", payload: { scenario: "price_target" } },
      { label: "Aggressive Price (10%)", endpoint: "/iris/showMarginScenario", payload: { scenario: "aggressive_price" } },
      { label: "Payment Terms Only", endpoint: "/iris/showMarginScenario", payload: { scenario: "terms_only" } },
      { label: "Do Nothing", endpoint: "/iris/showMarginScenario", payload: { scenario: "do_nothing" } },
    ],
  },
  {
    title: "Margin Analysis",
    color: "bg-cyan-600 hover:bg-cyan-700",
    buttons: [
      { label: "Comparison View", endpoint: "/iris/showMarginComparison" },
      { label: "Scenario Graph", endpoint: "/iris/showScenarioGraph", payload: { type: "margin" } },
      { label: "Timeline", endpoint: "/iris/showTimeline", payload: { type: "margin" } },
      { label: "Decision Confirmed", endpoint: "/iris/showDecisionConfirmation", payload: { decisionType: "margin" } },
    ],
  },
  {
    title: "Interviews",
    color: "bg-indigo-600 hover:bg-indigo-700",
    buttons: [
      { label: "Start Interviews", endpoint: "/iris/startInterviews" },
      { label: "Show Sales Synthesis", endpoint: "/iris/showSynthesis", payload: { source: "sales" } },
      { label: "Show Procurement Synthesis", endpoint: "/iris/showSynthesis", payload: { source: "procurement" } },
      { label: "Show Combined Synthesis", endpoint: "/iris/showSynthesis", payload: { source: "combined" } },
      { label: "Recovery Calculator", endpoint: "/iris/showRecoveryCalculator" },
    ],
  },
  {
    title: "Email",
    color: "bg-pink-600 hover:bg-pink-700",
    buttons: [
      { label: "Show Maintenance Email", endpoint: "/iris/showEmailDraft", payload: { emailType: "maintenance" } },
      { label: "Show Margin Email", endpoint: "/iris/showEmailDraft", payload: { emailType: "margin_meeting" } },
    ],
  },
];

export function TestControlPanel() {
  const [lastResponse, setLastResponse] = useState<string>("");
  const [loading, setLoading] = useState<string | null>(null);

  const callEndpoint = async (endpoint: string, payload?: Record<string, unknown>) => {
    const buttonKey = `${endpoint}-${JSON.stringify(payload || {})}`;
    setLoading(buttonKey);

    try {
      const response = await fetch(`${CONVEX_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: SESSION_ID, ...payload }),
      });

      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
        setLastResponse(JSON.stringify(result, null, 2));
      } catch {
        setLastResponse(text || `HTTP ${response.status} OK`);
      }
    } catch (error) {
      setLastResponse(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Iris Dashboard Test Control Panel</h1>
          <p className="text-slate-400">Click buttons to trigger views. Watch the dashboard in another window.</p>
          <p className="text-slate-500 text-sm mt-1">Session: {SESSION_ID} | Convex: {CONVEX_URL}</p>
        </div>

        {/* Grid of sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {sections.map((section) => (
            <div key={section.title} className="bg-slate-800 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-white mb-3 border-b border-slate-700 pb-2">
                {section.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {section.buttons.map((btn) => {
                  const buttonKey = `${btn.endpoint}-${JSON.stringify(btn.payload || {})}`;
                  const isLoading = loading === buttonKey;

                  return (
                    <button
                      key={buttonKey}
                      onClick={() => callEndpoint(btn.endpoint, btn.payload)}
                      disabled={isLoading}
                      className={`px-3 py-2 text-sm font-medium text-white rounded-md transition-colors ${
                        isLoading ? "opacity-50 cursor-wait" : section.color
                      }`}
                    >
                      {isLoading ? "..." : btn.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Response Panel */}
        <div className="bg-slate-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 border-b border-slate-700 pb-2">
            Last Response
          </h2>
          <pre className="bg-slate-900 p-4 rounded-md text-sm text-slate-300 overflow-auto max-h-64 font-mono">
            {lastResponse || "Click a button to see the response..."}
          </pre>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 flex gap-4 flex-wrap">
          <button
            onClick={() => {
              const dashboardUrl = window.location.origin;
              window.open(dashboardUrl, "_blank");
            }}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md text-sm font-medium"
          >
            Open Dashboard in New Tab
          </button>
          <button
            onClick={() => setLastResponse("")}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md text-sm font-medium"
          >
            Clear Response
          </button>
        </div>
      </div>
    </div>
  );
}
