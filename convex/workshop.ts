import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================================
// QUERIES
// ============================================================

// Get session by ID
export const getSession = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();
  },
});

// Get full state (session + maintenance + margin + interview inputs + calculated outputs)
export const getFullState = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    const maintenance = await ctx.db
      .query("maintenance")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    const margin = await ctx.db
      .query("margin")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    const calculatedOutputs = await ctx.db
      .query("calculatedOutputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    const emails = await ctx.db
      .query("emails")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    return {
      session,
      maintenance,
      margin,
      interviewInputs,
      calculatedOutputs,
      emails,
    };
  },
});

// ============================================================
// SESSION MUTATIONS
// ============================================================

// Initialize session with all data
export const initializeSession = mutation({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    // Check if session already exists
    const existing = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (existing) {
      return { success: true, message: "Session already exists", sessionId: args.sessionId };
    }

    const now = Date.now();

    // Create session
    await ctx.db.insert("sessions", {
      sessionId: args.sessionId,
      currentView: "morning_briefing",
      currentSubView: undefined,
      phase: "act1",
      maintenanceStatus: "amber",
      maintenanceLabel: "SMS 3000 Press — 80% Efficiency",
      marginStatus: "amber",
      marginLabel: "12 Accounts Below Target Margin",
      currentImage: undefined,
      currentImageCaption: undefined,
      interviewMode: false,
      salesInterviewActive: false,
      salesInterviewComplete: false,
      procurementInterviewActive: false,
      procurementInterviewComplete: false,
      salesTranscript: [],
      procurementTranscript: [],
      emailDrafts: [],
      maintenanceDecision: undefined,
      marginDecision: undefined,
      meetingDate: undefined,
      meetingTime: undefined,
      meetingType: undefined,
      createdAt: now,
      updatedAt: now,
    });

    // Create maintenance data
    await ctx.db.insert("maintenance", {
      sessionId: args.sessionId,
      machineId: "ABM-PP-001",
      machineName: "SMS 3000-ton Horizontal Aluminum Extrusion Press",
      location: "Atlas Broadfield Manufacturing, Jebel Ali",
      originalCost: 28500000,
      currentBookValue: 15675000,
      commissionedDate: "March 2017",
      currentEfficiency: 80,
      ratedEfficiency: 100,
      currentOutput: 1920,
      ratedOutput: 2400,
      revenueFromPress: 51200000,
      revenuePercentage: 58,
      annualLoss: 2300000,
      monthlyLoss: 192000,
      diagnosticCost: 26000,
      fullRepairCost: 1861000,
      partsCost: 455000,
      laborCost: 180000,
      downtimeCost: 1200000,
      repairDowntimeWeeks: 3,
      expectedEfficiencyAfterRepair: 93,
      paybackMonths: 9.7,
      threeYearROI: 271,
      confidencePercent: 87,
      catastrophicFailureRisk: 15,
      catastrophicFailureCostMin: 13000000,
      catastrophicFailureCostMax: 19000000,
      newMachineCost: 33930000,
      newMachinePaybackYears: 14.7,
      inHouseCostPerKg: 6.47,
      outsourcedCostPerKg: 7.80,
      sellingPricePerKg: 8.50,
      efficiencyHistory: [
        { year: 2017, efficiency: 96 },
        { year: 2018, efficiency: 97 },
        { year: 2019, efficiency: 97 },
        { year: 2020, efficiency: 96 },
        { year: 2021, efficiency: 95 },
        { year: 2022, efficiency: 90 },
        { year: 2023, efficiency: 87 },
        { year: 2024, efficiency: 84 },
        { year: 2025, efficiency: 82 },
        { year: 2026, efficiency: 80 },
      ],
      activeWhatIf: undefined,
      whatIfResults: undefined,
    });

    // Create margin data with 12 customer accounts
    await ctx.db.insert("margin", {
      sessionId: args.sessionId,
      accountsAffected: 12,
      revenueAtRisk: 51800000,
      totalRevenue: 152000000,
      revenuePercentage: 34,
      currentMargin: 6,
      historicalMargin: 32,
      annualGap: 13468000,
      priceErosionPercent: 14,
      supplierCostIncreasePercent: 11,
      currentPaymentDays: 82,
      historicalPaymentDays: 30,
      priceErosionImpact: 7252000,
      supplierCostImpact: 5698000,
      paymentTermsImpact: 590379,
      currentSupplier: "Nordic Greystone Materials",
      currentSupplierUnitPrice: 242.02,
      annualProcurementVolume: 18200000,
      customerAccounts: [
        { name: "Customer 1 (UAE)", revenue: 6200000, margin: 5.8 },
        { name: "Customer 2 (Bahrain)", revenue: 5800000, margin: 6.2 },
        { name: "Customer 3 (UAE)", revenue: 5400000, margin: 5.5 },
        { name: "Customer 4 (Bahrain)", revenue: 5100000, margin: 6.8 },
        { name: "Customer 5 (Saudi Arabia)", revenue: 4900000, margin: 5.2 },
        { name: "Customer 6 (Qatar)", revenue: 4600000, margin: 6.5 },
        { name: "Customer 7 (Kuwait)", revenue: 4300000, margin: 5.9 },
        { name: "Customer 8 (Oman)", revenue: 4000000, margin: 6.1 },
        { name: "Customer 9 (Jordan)", revenue: 3800000, margin: 5.4 },
        { name: "Customer 10 (Lebanon)", revenue: 3500000, margin: 6.3 },
        { name: "Customer 11 (Egypt)", revenue: 2400000, margin: 6.7 },
        { name: "Customer 12 (Morocco)", revenue: 1800000, margin: 5.6 },
      ],
      marginHistory: [
        { year: 2021, revenue: 47200000, margin: 32, grossProfit: 15104000 },
        { year: 2022, revenue: 48500000, margin: 24, grossProfit: 11640000 },
        { year: 2023, revenue: 49800000, margin: 17, grossProfit: 8466000 },
        { year: 2024, revenue: 50600000, margin: 11, grossProfit: 5566000 },
        { year: 2025, revenue: 51800000, margin: 6, grossProfit: 3108000 },
      ],
      activeWhatIf: undefined,
      whatIfResults: undefined,
    });

    // Create interview inputs (empty initially)
    await ctx.db.insert("interviewInputs", {
      sessionId: args.sessionId,
      priceRecoveryTarget: undefined,
      paymentTermsTarget: undefined,
      customerAttritionEstimate: undefined,
      supplierDiscountAchievable: undefined,
      volumeToSwitch: undefined,
      transitionTimelineWeeks: undefined,
      salesNotes: undefined,
      procurementNotes: undefined,
      updatedAt: now,
    });

    // Create calculated outputs (zeroed initially)
    await ctx.db.insert("calculatedOutputs", {
      sessionId: args.sessionId,
      priceRecoveryAed: 0,
      termsImprovementAed: 0,
      supplierSavingsAed: 0,
      totalAnnualRecovery: 0,
      newMarginPercent: 6,
      accountsLeaving: 0,
      revenueLost: 0,
      marginLost: 0,
      workingCapitalFreed: 0,
      updatedAt: now,
    });

    return { success: true, message: "Workshop initialized", sessionId: args.sessionId };
  },
});

// Set view
export const setView = mutation({
  args: {
    sessionId: v.string(),
    view: v.string(),
    subView: v.optional(v.string()),
    phase: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      throw new Error(`Session not found: ${args.sessionId}`);
    }

    const updates: Record<string, unknown> = {
      currentView: args.view,
      currentSubView: args.subView,
      updatedAt: Date.now(),
    };

    if (args.phase) {
      updates.phase = args.phase;
    }

    await ctx.db.patch(session._id, updates);

    return { success: true, view: args.view, subView: args.subView };
  },
});

// Show image
export const showImage = mutation({
  args: {
    sessionId: v.string(),
    imagePath: v.string(),
    caption: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      throw new Error(`Session not found: ${args.sessionId}`);
    }

    await ctx.db.patch(session._id, {
      currentView: "image",
      currentImage: args.imagePath,
      currentImageCaption: args.caption || "",
      updatedAt: Date.now(),
    });

    return { success: true, view: "image", imagePath: args.imagePath };
  },
});

// Update card status
export const updateCardStatus = mutation({
  args: {
    sessionId: v.string(),
    cardType: v.string(), // "maintenance" | "margin"
    status: v.string(), // "amber" | "red" | "blue" | "green"
    label: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      throw new Error(`Session not found: ${args.sessionId}`);
    }

    const updates: Record<string, unknown> = { updatedAt: Date.now() };

    if (args.cardType === "maintenance") {
      updates.maintenanceStatus = args.status;
      if (args.label) updates.maintenanceLabel = args.label;
    } else if (args.cardType === "margin") {
      updates.marginStatus = args.status;
      if (args.label) updates.marginLabel = args.label;
    }

    await ctx.db.patch(session._id, updates);

    return { success: true, cardType: args.cardType, status: args.status };
  },
});

// Record decision
export const recordDecision = mutation({
  args: {
    sessionId: v.string(),
    decisionType: v.string(), // "maintenance" | "margin"
    decision: v.string(),
    details: v.optional(v.object({
      meetingType: v.optional(v.string()),
      date: v.optional(v.string()),
      time: v.optional(v.string()),
    })),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      throw new Error(`Session not found: ${args.sessionId}`);
    }

    const updates: Record<string, unknown> = { updatedAt: Date.now() };

    if (args.decisionType === "maintenance") {
      updates.maintenanceDecision = args.decision;
    } else if (args.decisionType === "margin") {
      updates.marginDecision = args.decision;
      if (args.details) {
        if (args.details.meetingType) updates.meetingType = args.details.meetingType;
        if (args.details.date) updates.meetingDate = args.details.date;
        if (args.details.time) updates.meetingTime = args.details.time;
      }
    }

    await ctx.db.patch(session._id, updates);

    return { success: true, decisionType: args.decisionType, decision: args.decision };
  },
});

// Start interviews (enter interview mode)
export const startInterviews = mutation({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      throw new Error(`Session not found: ${args.sessionId}`);
    }

    await ctx.db.patch(session._id, {
      currentView: "interview",
      phase: "act3_interviews",
      interviewMode: true,
      salesInterviewActive: true,
      procurementInterviewActive: true,
      salesTranscript: [],
      procurementTranscript: [],
      updatedAt: Date.now(),
    });

    return { success: true, message: "Interview mode started" };
  },
});

// Reset session
export const resetSession = mutation({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    // Delete existing data
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (session) await ctx.db.delete(session._id);

    const maintenance = await ctx.db
      .query("maintenance")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (maintenance) await ctx.db.delete(maintenance._id);

    const margin = await ctx.db
      .query("margin")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (margin) await ctx.db.delete(margin._id);

    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (interviewInputs) await ctx.db.delete(interviewInputs._id);

    const calculatedOutputs = await ctx.db
      .query("calculatedOutputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (calculatedOutputs) await ctx.db.delete(calculatedOutputs._id);

    const emails = await ctx.db
      .query("emails")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    for (const email of emails) {
      await ctx.db.delete(email._id);
    }

    return { success: true, message: "Session reset" };
  },
});
