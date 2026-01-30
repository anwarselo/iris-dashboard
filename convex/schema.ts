import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ============================================================
  // SESSION STATE - Primary state management for the workshop
  // ============================================================
  sessions: defineTable({
    sessionId: v.string(),

    // Current View
    currentView: v.string(), // "morning_briefing" | "maintenance" | "margin" | "interview" | "synthesis" | "recovery_calculator" | "whatif" | "email" | "summary" | "image"
    currentSubView: v.optional(v.string()), // For nested views like "efficiency_trend", "revenue_margin_chart", etc.

    // Workshop Phase
    phase: v.optional(v.string()), // "act1" | "act2_maintenance" | "act3_margin_intro" | "act3_interviews" | "act3_synthesis" | "act3_whatif" | "decisions" | "emails" | "complete"

    // Priority Cards
    maintenanceStatus: v.optional(v.string()), // "amber" | "red" | "blue" | "green"
    maintenanceLabel: v.optional(v.string()),
    marginStatus: v.optional(v.string()),
    marginLabel: v.optional(v.string()),

    // Legacy fields (from old schema - for backward compatibility)
    isQAMode: v.optional(v.boolean()),
    vatStatus: v.optional(v.string()),
    efficiencyHighlightDate: v.optional(v.string()),
    highlightId: v.optional(v.string()),
    highlightType: v.optional(v.string()),
    highlightUntil: v.optional(v.number()),
    intervieweeRole: v.optional(v.string()),
    maintenanceActionLabel: v.optional(v.string()),

    // Additional legacy fields from old sessions
    currentPdf: v.optional(v.string()),
    efficiencyHistory: v.optional(v.array(v.number())),
    efficiencyValue: v.optional(v.number()),
    highlightedField: v.optional(v.string()),
    maintenanceHistory: v.optional(v.array(v.number())),
    maintenanceValue: v.optional(v.number()),
    marginValue: v.optional(v.number()),
    scenario1Active: v.optional(v.boolean()),
    scenario1AnimateHistory: v.optional(v.boolean()),
    scenario1Scenarios: v.optional(v.array(v.any())),
    scenario1Step: v.optional(v.number()),
    vatValue: v.optional(v.number()),

    // Current Image (for image view)
    currentImage: v.optional(v.string()),
    currentImageCaption: v.optional(v.string()),

    // Interview State
    interviewMode: v.optional(v.boolean()),
    salesInterviewActive: v.optional(v.boolean()),
    salesInterviewComplete: v.optional(v.boolean()),
    procurementInterviewActive: v.optional(v.boolean()),
    procurementInterviewComplete: v.optional(v.boolean()),

    // Transcripts (for display)
    salesTranscript: v.optional(v.array(
      v.object({
        speaker: v.string(),
        text: v.string(),
        timestamp: v.number(),
      })
    )),
    procurementTranscript: v.optional(v.array(
      v.object({
        speaker: v.string(),
        text: v.string(),
        timestamp: v.number(),
      })
    )),

    // Email Drafts
    emailDrafts: v.optional(v.array(
      v.object({
        id: v.string(),
        type: v.string(), // "maintenance" | "margin_meeting"
        to: v.string(),
        subject: v.string(),
        body: v.string(),
        status: v.string(), // "draft" | "sending" | "sent"
      })
    )),

    // Decision tracking
    maintenanceDecision: v.optional(v.string()), // "approved" | "deferred"
    marginDecision: v.optional(v.string()), // "meeting_scheduled"
    meetingDate: v.optional(v.string()),
    meetingTime: v.optional(v.string()),
    meetingType: v.optional(v.string()), // "joint" | "separate"

    // Timestamps
    createdAt: v.optional(v.number()),
    updatedAt: v.number(),
  }).index("by_sessionId", ["sessionId"]),

  // ============================================================
  // MAINTENANCE SCENARIO (Act 2) - SMS 3000-ton Press
  // ============================================================
  maintenance: defineTable({
    sessionId: v.string(),

    // Fixed Data - Machine Details
    machineId: v.string(), // "ABM-PP-001"
    machineName: v.string(), // "SMS 3000-ton Horizontal Aluminum Extrusion Press"
    location: v.string(), // "Atlas Broadfield Manufacturing, Jebel Ali"
    originalCost: v.number(), // 28500000
    currentBookValue: v.number(), // 15675000
    commissionedDate: v.string(), // "March 2017"

    // Efficiency Data
    currentEfficiency: v.number(), // 80
    ratedEfficiency: v.number(), // 100
    currentOutput: v.number(), // 1920 kg/hr
    ratedOutput: v.number(), // 2400 kg/hr
    revenueFromPress: v.number(), // 51200000
    revenuePercentage: v.number(), // 58

    // Financial Impact
    annualLoss: v.number(), // 2300000
    monthlyLoss: v.number(), // 192000

    // Repair Data
    diagnosticCost: v.number(), // 26000
    fullRepairCost: v.number(), // 1861000
    partsCost: v.number(), // 455000
    laborCost: v.number(), // 180000
    downtimeCost: v.number(), // 1200000
    repairDowntimeWeeks: v.number(), // 3

    // Expected Outcomes
    expectedEfficiencyAfterRepair: v.number(), // 93
    paybackMonths: v.number(), // 9.7
    threeYearROI: v.number(), // 271
    confidencePercent: v.number(), // 87

    // Risk Data
    catastrophicFailureRisk: v.number(), // 15 (percent over 12 months)
    catastrophicFailureCostMin: v.number(), // 13000000
    catastrophicFailureCostMax: v.number(), // 19000000

    // Replacement Data
    newMachineCost: v.number(), // 33930000
    newMachinePaybackYears: v.number(), // 14.7

    // Outsourcing Data
    inHouseCostPerKg: v.number(), // 6.47
    outsourcedCostPerKg: v.number(), // 7.80
    sellingPricePerKg: v.number(), // 8.50

    // Efficiency History (for trend chart)
    efficiencyHistory: v.array(
      v.object({
        year: v.number(),
        efficiency: v.number(),
      })
    ),

    // What-If Active Scenario
    activeWhatIf: v.optional(v.string()),
    whatIfResults: v.optional(
      v.object({
        scenarioName: v.string(),
        totalCost: v.number(),
        annualImpact: v.number(),
        recommendation: v.string(),
        details: v.optional(v.any()),
      })
    ),
  }).index("by_sessionId", ["sessionId"]),

  // ============================================================
  // MARGIN SCENARIO (Act 3) - 12 Customer Accounts
  // ============================================================
  margin: defineTable({
    sessionId: v.string(),

    // Fixed Data - The Problem
    accountsAffected: v.number(), // 12
    revenueAtRisk: v.number(), // 51800000
    totalRevenue: v.number(), // 152000000
    revenuePercentage: v.number(), // 34
    currentMargin: v.number(), // 6
    historicalMargin: v.number(), // 32
    annualGap: v.number(), // 13468000

    // Erosion Details
    priceErosionPercent: v.number(), // 14
    supplierCostIncreasePercent: v.number(), // 11
    currentPaymentDays: v.number(), // 82
    historicalPaymentDays: v.number(), // 30

    // Erosion Breakdown
    priceErosionImpact: v.number(), // 7252000
    supplierCostImpact: v.number(), // 5698000
    paymentTermsImpact: v.number(), // 590379

    // Supplier Data
    currentSupplier: v.string(), // "Nordic Greystone Materials"
    currentSupplierUnitPrice: v.number(), // 242.02
    annualProcurementVolume: v.number(), // 18200000 (AED value)

    // Customer Accounts (12 accounts)
    customerAccounts: v.array(
      v.object({
        name: v.string(),
        revenue: v.number(),
        margin: v.number(),
      })
    ),

    // Margin History (for trend chart)
    marginHistory: v.array(
      v.object({
        year: v.number(),
        revenue: v.number(),
        margin: v.number(),
        grossProfit: v.number(),
      })
    ),

    // What-If Active Scenario
    activeWhatIf: v.optional(v.string()),
    whatIfResults: v.optional(
      v.object({
        scenarioName: v.string(),
        totalRecovery: v.number(),
        newMargin: v.number(),
        details: v.optional(v.any()),
      })
    ),
  }).index("by_sessionId", ["sessionId"]),

  // ============================================================
  // INTERVIEW INPUTS (From Live Interviews - Dynamic)
  // ============================================================
  interviewInputs: defineTable({
    sessionId: v.string(),

    // From Sales Manager Interview
    priceRecoveryTarget: v.optional(v.number()), // e.g., 7 (percent)
    paymentTermsTarget: v.optional(v.number()), // e.g., 45 (days)
    customerAttritionEstimate: v.optional(v.number()), // e.g., 15 (percent)

    // From Procurement Manager Interview
    supplierDiscountAchievable: v.optional(v.number()), // e.g., 10 (percent)
    volumeToSwitch: v.optional(v.number()), // e.g., 40 (percent)
    transitionTimelineWeeks: v.optional(v.number()), // e.g., 8

    // Qualitative Notes (optional - for synthesis)
    salesNotes: v.optional(v.string()),
    procurementNotes: v.optional(v.string()),

    updatedAt: v.number(),
  }).index("by_sessionId", ["sessionId"]),

  // ============================================================
  // CALCULATED OUTPUTS (Dynamic - computed from interview inputs)
  // ============================================================
  calculatedOutputs: defineTable({
    sessionId: v.string(),

    // Calculated from interview inputs
    priceRecoveryAed: v.number(),
    termsImprovementAed: v.number(),
    supplierSavingsAed: v.number(),
    totalAnnualRecovery: v.number(),
    newMarginPercent: v.number(),

    // Attrition calculations
    accountsLeaving: v.number(),
    revenueLost: v.number(),
    marginLost: v.number(),

    // Working capital impact
    workingCapitalFreed: v.number(),

    updatedAt: v.number(),
  }).index("by_sessionId", ["sessionId"]),

  // ============================================================
  // EMAILS - Drafts and sent status
  // ============================================================
  emails: defineTable({
    sessionId: v.string(),
    emailId: v.string(),
    type: v.string(), // "maintenance" | "margin_meeting"
    to: v.string(),
    subject: v.string(),
    body: v.string(),
    status: v.string(), // "draft" | "sent"
    sentAt: v.optional(v.number()),
    resendId: v.optional(v.string()),
  }).index("by_sessionId", ["sessionId"]).index("by_type", ["sessionId", "type"]),
});
