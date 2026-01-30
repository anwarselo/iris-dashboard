import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// ============================================================
// CORS HEADERS (Required for ElevenLabs webhooks)
// ============================================================
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// Helper to create JSON response
const jsonResponse = (data: unknown, status = 200) => {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
};

// Handle OPTIONS preflight for all routes
const corsHandler = httpAction(async () => {
  return new Response(null, { status: 204, headers: corsHeaders });
});

// ============================================================
// WORKSHOP CONTROL ENDPOINTS
// ============================================================

// Start workshop - initialize session
http.route({
  path: "/iris/startWorkshop",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.initializeSession, { sessionId });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/startWorkshop", method: "OPTIONS", handler: corsHandler });

// Reset session
http.route({
  path: "/iris/reset",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    await ctx.runMutation(api.workshop.resetSession, { sessionId });
    // Re-initialize
    const result = await ctx.runMutation(api.workshop.initializeSession, { sessionId });
    return jsonResponse({ ...result, message: "Session reset and re-initialized" });
  }),
});
http.route({ path: "/iris/reset", method: "OPTIONS", handler: corsHandler });

// Get state
http.route({
  path: "/iris/getState",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const state = await ctx.runQuery(api.workshop.getFullState, { sessionId });
    return jsonResponse({ success: true, state });
  }),
});
http.route({ path: "/iris/getState", method: "OPTIONS", handler: corsHandler });

// ============================================================
// VIEW CONTROL ENDPOINTS
// ============================================================

// Show morning briefing
http.route({
  path: "/iris/showMorningBriefing",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "morning_briefing",
      phase: "act1",
    });
    return jsonResponse({ ...result, message: "Showing morning briefing" });
  }),
});
http.route({ path: "/iris/showMorningBriefing", method: "OPTIONS", handler: corsHandler });

// Show maintenance
http.route({
  path: "/iris/showMaintenance",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      phase: "act2_maintenance",
    });
    return jsonResponse({ ...result, message: "Showing maintenance view" });
  }),
});
http.route({ path: "/iris/showMaintenance", method: "OPTIONS", handler: corsHandler });

// Show margin overview
http.route({
  path: "/iris/showMarginOverview",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      phase: "act3_margin_intro",
    });
    return jsonResponse({ ...result, message: "Showing margin overview" });
  }),
});
http.route({ path: "/iris/showMarginOverview", method: "OPTIONS", handler: corsHandler });

// Show final summary
http.route({
  path: "/iris/showFinalSummary",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "summary",
      phase: "complete",
    });
    return jsonResponse({ ...result, message: "Showing final summary" });
  }),
});
http.route({ path: "/iris/showFinalSummary", method: "OPTIONS", handler: corsHandler });

// ============================================================
// MAINTENANCE SPECIFIC ENDPOINTS
// ============================================================

// Show maintenance image
http.route({
  path: "/iris/showMaintenanceImage",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const imageId = body.imageId;
    const caption = body.caption;

    // Map imageId to actual paths
    const imageMap: Record<string, string> = {
      machine_wide: "/images/The_machine__2k_202601300039.jpeg",
      machine_closeup: "/images/Closeup_of_the_2k_202601300039.jpeg",
      seal_diagram: "/images/The_comparison__2k_202601300041.jpeg",
      failure_point: "/images/The_failure_point_2k_202601300039.jpeg",
      press_overview: "/images/The_machine__2k_202601300039.jpeg",
    };

    const imagePath = imageMap[imageId] || imageMap.machine_wide;

    const result = await ctx.runMutation(api.workshop.showImage, {
      sessionId,
      imagePath,
      caption: caption || "",
    });
    return jsonResponse({ ...result, message: `Showing image: ${imageId}` });
  }),
});
http.route({ path: "/iris/showMaintenanceImage", method: "OPTIONS", handler: corsHandler });

// Show efficiency trend
http.route({
  path: "/iris/showEfficiencyTrend",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "efficiency_trend",
    });
    return jsonResponse({ ...result, message: "Showing efficiency trend" });
  }),
});
http.route({ path: "/iris/showEfficiencyTrend", method: "OPTIONS", handler: corsHandler });

// Show maintenance ROI
http.route({
  path: "/iris/showMaintenanceROI",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "roi",
    });
    return jsonResponse({ ...result, message: "Showing maintenance ROI" });
  }),
});
http.route({ path: "/iris/showMaintenanceROI", method: "OPTIONS", handler: corsHandler });

// ============================================================
// NEW VISUAL COMPONENT ENDPOINTS
// ============================================================

// Show Asset Card
http.route({
  path: "/iris/showAssetCard",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "asset_card",
    });
    return jsonResponse({ ...result, message: "Showing asset card" });
  }),
});
http.route({ path: "/iris/showAssetCard", method: "OPTIONS", handler: corsHandler });

// Show Maintenance History
http.route({
  path: "/iris/showMaintenanceHistory",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "history",
    });
    return jsonResponse({ ...result, message: "Showing maintenance history timeline" });
  }),
});
http.route({ path: "/iris/showMaintenanceHistory", method: "OPTIONS", handler: corsHandler });

// Show Turkish Case Study
http.route({
  path: "/iris/showTurkishCase",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "turkish_case",
    });
    return jsonResponse({ ...result, message: "Showing Turkish case study" });
  }),
});
http.route({ path: "/iris/showTurkishCase", method: "OPTIONS", handler: corsHandler });

// Show Interview Request Card
http.route({
  path: "/iris/showInterviewRequest",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: "interview_request",
    });
    return jsonResponse({ ...result, message: "Showing interview request card" });
  }),
});
http.route({ path: "/iris/showInterviewRequest", method: "OPTIONS", handler: corsHandler });

// Show Maintenance Scenario
http.route({
  path: "/iris/showMaintenanceScenario",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const scenario = body.scenario;

    if (!scenario) {
      return jsonResponse({ success: false, error: "scenario is required" }, 400);
    }

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: `scenario_${scenario}`,
    });
    return jsonResponse({ ...result, message: `Showing maintenance scenario: ${scenario}` });
  }),
});
http.route({ path: "/iris/showMaintenanceScenario", method: "OPTIONS", handler: corsHandler });

// Show Margin Scenario
http.route({
  path: "/iris/showMarginScenario",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const scenario = body.scenario;

    if (!scenario) {
      return jsonResponse({ success: false, error: "scenario is required" }, 400);
    }

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: `scenario_${scenario}`,
    });
    return jsonResponse({ ...result, message: `Showing margin scenario: ${scenario}` });
  }),
});
http.route({ path: "/iris/showMarginScenario", method: "OPTIONS", handler: corsHandler });

// Show Maintenance Comparison
http.route({
  path: "/iris/showMaintenanceComparison",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "comparison",
    });
    return jsonResponse({ ...result, message: "Showing maintenance comparison view" });
  }),
});
http.route({ path: "/iris/showMaintenanceComparison", method: "OPTIONS", handler: corsHandler });

// Show Margin Comparison
http.route({
  path: "/iris/showMarginComparison",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: "comparison",
    });
    return jsonResponse({ ...result, message: "Showing margin comparison view" });
  }),
});
http.route({ path: "/iris/showMarginComparison", method: "OPTIONS", handler: corsHandler });

// Show Scenario Graph
http.route({
  path: "/iris/showScenarioGraph",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const type = body.type || "maintenance";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: type,
      subView: "graph",
    });
    return jsonResponse({ ...result, message: `Showing ${type} scenario graph` });
  }),
});
http.route({ path: "/iris/showScenarioGraph", method: "OPTIONS", handler: corsHandler });

// Show Timeline
http.route({
  path: "/iris/showTimeline",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const type = body.type || "maintenance";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: type === "combined" ? "summary" : type,
      subView: "timeline",
    });
    return jsonResponse({ ...result, message: `Showing ${type} timeline` });
  }),
});
http.route({ path: "/iris/showTimeline", method: "OPTIONS", handler: corsHandler });

// Show Decision Confirmation
http.route({
  path: "/iris/showDecisionConfirmation",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const decisionType = body.decisionType || "maintenance";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: decisionType,
      subView: "decision_confirmed",
    });
    return jsonResponse({ ...result, message: `Showing ${decisionType} decision confirmation` });
  }),
});
http.route({ path: "/iris/showDecisionConfirmation", method: "OPTIONS", handler: corsHandler });

// Calculate maintenance what-if
http.route({
  path: "/iris/calculateMaintenanceWhatIf",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const scenario = body.scenario;

    if (!scenario) {
      return jsonResponse({ success: false, error: "scenario is required" }, 400);
    }

    const result = await ctx.runMutation(api.maintenance.calculateWhatIf, {
      sessionId,
      scenario,
    });

    // Also update view to show whatif
    await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "maintenance",
      subView: "whatif",
    });

    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/calculateMaintenanceWhatIf", method: "OPTIONS", handler: corsHandler });

// ============================================================
// MARGIN SPECIFIC ENDPOINTS
// ============================================================

// Show revenue vs margin chart
http.route({
  path: "/iris/showRevenueMarginChart",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: "revenue_margin_chart",
    });
    return jsonResponse({ ...result, message: "Showing revenue vs margin chart" });
  }),
});
http.route({ path: "/iris/showRevenueMarginChart", method: "OPTIONS", handler: corsHandler });

// Show customer heatmap
http.route({
  path: "/iris/showCustomerHeatmap",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: "customer_heatmap",
    });
    return jsonResponse({ ...result, message: "Showing customer heatmap" });
  }),
});
http.route({ path: "/iris/showCustomerHeatmap", method: "OPTIONS", handler: corsHandler });

// Show erosion breakdown
http.route({
  path: "/iris/showErosionBreakdown",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: "erosion_breakdown",
    });
    return jsonResponse({ ...result, message: "Showing erosion breakdown" });
  }),
});
http.route({ path: "/iris/showErosionBreakdown", method: "OPTIONS", handler: corsHandler });

// Calculate margin what-if
http.route({
  path: "/iris/calculateMarginWhatIf",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const scenario = body.scenario;
    const overrideValue = body.overrideValue;

    if (!scenario) {
      return jsonResponse({ success: false, error: "scenario is required" }, 400);
    }

    const result = await ctx.runMutation(api.margin.calculateWhatIf, {
      sessionId,
      scenario,
      overrideValue,
    });

    // Also update view to show whatif
    await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "margin",
      subView: "whatif",
    });

    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/calculateMarginWhatIf", method: "OPTIONS", handler: corsHandler });

// ============================================================
// INTERVIEW ENDPOINTS
// ============================================================

// Start interviews
http.route({
  path: "/iris/startInterviews",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.startInterviews, { sessionId });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/startInterviews", method: "OPTIONS", handler: corsHandler });

// Update sales transcript
http.route({
  path: "/iris/updateSalesTranscript",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const speaker = body.speaker;
    const text = body.text;

    if (!speaker || !text) {
      return jsonResponse({ success: false, error: "speaker and text are required" }, 400);
    }

    const result = await ctx.runMutation(api.interviews.addTranscriptLine, {
      sessionId,
      interviewType: "sales",
      speaker,
      text,
    });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/updateSalesTranscript", method: "OPTIONS", handler: corsHandler });

// Update procurement transcript
http.route({
  path: "/iris/updateProcurementTranscript",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const speaker = body.speaker;
    const text = body.text;

    if (!speaker || !text) {
      return jsonResponse({ success: false, error: "speaker and text are required" }, 400);
    }

    const result = await ctx.runMutation(api.interviews.addTranscriptLine, {
      sessionId,
      interviewType: "procurement",
      speaker,
      text,
    });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/updateProcurementTranscript", method: "OPTIONS", handler: corsHandler });

// Save sales input
http.route({
  path: "/iris/saveSalesInput",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const field = body.field;
    const value = body.value;

    if (!field || value === undefined) {
      return jsonResponse({ success: false, error: "field and value are required" }, 400);
    }

    // Save input
    const saveResult = await ctx.runMutation(api.interviews.saveInput, {
      sessionId,
      field,
      value: Number(value),
    });

    // Recalculate outputs
    const calcResult = await ctx.runMutation(api.calculations.recalculate, { sessionId });

    return jsonResponse({ ...saveResult, calculations: calcResult.calculations });
  }),
});
http.route({ path: "/iris/saveSalesInput", method: "OPTIONS", handler: corsHandler });

// Save procurement input
http.route({
  path: "/iris/saveProcurementInput",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const field = body.field;
    const value = body.value;

    if (!field || value === undefined) {
      return jsonResponse({ success: false, error: "field and value are required" }, 400);
    }

    // Save input
    const saveResult = await ctx.runMutation(api.interviews.saveInput, {
      sessionId,
      field,
      value: Number(value),
    });

    // Recalculate outputs
    const calcResult = await ctx.runMutation(api.calculations.recalculate, { sessionId });

    return jsonResponse({ ...saveResult, calculations: calcResult.calculations });
  }),
});
http.route({ path: "/iris/saveProcurementInput", method: "OPTIONS", handler: corsHandler });

// Complete sales interview
http.route({
  path: "/iris/completeSalesInterview",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.interviews.completeInterview, {
      sessionId,
      interviewType: "sales",
    });
    return jsonResponse({ ...result, message: "Sales interview complete" });
  }),
});
http.route({ path: "/iris/completeSalesInterview", method: "OPTIONS", handler: corsHandler });

// Complete procurement interview
http.route({
  path: "/iris/completeProcurementInterview",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.interviews.completeInterview, {
      sessionId,
      interviewType: "procurement",
    });
    return jsonResponse({ ...result, message: "Procurement interview complete" });
  }),
});
http.route({ path: "/iris/completeProcurementInterview", method: "OPTIONS", handler: corsHandler });

// Show synthesis
http.route({
  path: "/iris/showSynthesis",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const source = body.source || "combined"; // "sales" | "procurement" | "combined"

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "synthesis",
      subView: source,
      phase: "act3_synthesis",
    });
    return jsonResponse({ ...result, message: `Showing ${source} synthesis` });
  }),
});
http.route({ path: "/iris/showSynthesis", method: "OPTIONS", handler: corsHandler });

// Show recovery calculator
http.route({
  path: "/iris/showRecoveryCalculator",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";

    const result = await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "recovery_calculator",
      phase: "act3_whatif",
    });
    return jsonResponse({ ...result, message: "Showing recovery calculator" });
  }),
});
http.route({ path: "/iris/showRecoveryCalculator", method: "OPTIONS", handler: corsHandler });

// ============================================================
// DECISION & CARD ENDPOINTS
// ============================================================

// Update card status
http.route({
  path: "/iris/updateCardStatus",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const cardType = body.cardType;
    const status = body.status;
    const label = body.label;

    if (!cardType || !status) {
      return jsonResponse({ success: false, error: "cardType and status are required" }, 400);
    }

    const result = await ctx.runMutation(api.workshop.updateCardStatus, {
      sessionId,
      cardType,
      status,
      label,
    });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/updateCardStatus", method: "OPTIONS", handler: corsHandler });

// Record decision
http.route({
  path: "/iris/recordDecision",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const decisionType = body.decisionType;
    const decision = body.decision;
    const details = body.details;

    if (!decisionType || !decision) {
      return jsonResponse({ success: false, error: "decisionType and decision are required" }, 400);
    }

    const result = await ctx.runMutation(api.workshop.recordDecision, {
      sessionId,
      decisionType,
      decision,
      details,
    });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/recordDecision", method: "OPTIONS", handler: corsHandler });

// ============================================================
// EMAIL ENDPOINTS
// ============================================================

// Show email draft
http.route({
  path: "/iris/showEmailDraft",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const emailType = body.emailType;

    if (!emailType) {
      return jsonResponse({ success: false, error: "emailType is required" }, 400);
    }

    // Create draft if doesn't exist
    await ctx.runMutation(api.emails.createDraft, {
      sessionId,
      emailType,
    });

    // Update view
    await ctx.runMutation(api.workshop.setView, {
      sessionId,
      view: "email",
      subView: emailType,
    });

    return jsonResponse({ success: true, message: `Showing ${emailType} email draft` });
  }),
});
http.route({ path: "/iris/showEmailDraft", method: "OPTIONS", handler: corsHandler });

// Update email draft
http.route({
  path: "/iris/updateEmailDraft",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const emailType = body.emailType;
    const field = body.field;
    const value = body.value;

    if (!emailType || !field || !value) {
      return jsonResponse({ success: false, error: "emailType, field, and value are required" }, 400);
    }

    const result = await ctx.runMutation(api.emails.updateDraft, {
      sessionId,
      emailType,
      field,
      value,
    });
    return jsonResponse(result);
  }),
});
http.route({ path: "/iris/updateEmailDraft", method: "OPTIONS", handler: corsHandler });

// Send email
http.route({
  path: "/iris/sendEmail",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await request.json();
    const sessionId = body.sessionId || "demo-2026-02-11";
    const emailType = body.emailType;

    if (!emailType) {
      return jsonResponse({ success: false, error: "emailType is required" }, 400);
    }

    // Get email draft
    const email = await ctx.runQuery(api.emails.getDraft, { sessionId, emailType });

    if (!email) {
      return jsonResponse({ success: false, error: "Email draft not found" }, 404);
    }

    // Send via Resend API
    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer re_gVnm1aP4_QBDdfxLeCBTz4rDekcer7BoK`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Iris <iris@sedarai.com>",
          to: email.to.split(",").map((e: string) => e.trim()),
          subject: email.subject,
          text: email.body,
        }),
      });

      const resendResult = await resendResponse.json();

      // Mark as sent
      await ctx.runMutation(api.emails.markSent, {
        sessionId,
        emailType,
        resendId: resendResult.id,
      });

      return jsonResponse({
        success: true,
        message: "Email sent",
        resendId: resendResult.id,
      });
    } catch (error) {
      // If Resend fails, still mark as sent for demo purposes
      await ctx.runMutation(api.emails.markSent, {
        sessionId,
        emailType,
        resendId: "demo-send",
      });

      return jsonResponse({
        success: true,
        message: "Email sent (demo mode)",
        note: "Resend API not configured, but email marked as sent for demo",
      });
    }
  }),
});
http.route({ path: "/iris/sendEmail", method: "OPTIONS", handler: corsHandler });

export default http;
