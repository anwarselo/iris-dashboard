import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================================
// QUERIES
// ============================================================

export const getOutputs = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("calculatedOutputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();
  },
});

// ============================================================
// CALCULATION FORMULAS
// Based on the margin scenario from workshop_act_3_margin_erosion.md
//
// price_recovery_aed = 51,800,000 × price_recovery_target / 100
// terms_improvement_aed = (82 - payment_terms_target) × (51,800,000/365) × 0.08
// supplier_savings_aed = 18,200,000 × volume_to_switch/100 × supplier_discount_achievable/100
// total_annual_recovery = price_recovery_aed + terms_improvement_aed + supplier_savings_aed
// new_margin = 6 + (total_annual_recovery / 51,800,000 × 100)
// accounts_leaving = 12 × customer_attrition_estimate / 100
// revenue_lost = accounts_leaving × 4,316,667 (avg revenue per account)
// margin_lost = revenue_lost × 0.06
// ============================================================

// Fixed values from the margin scenario
const REVENUE_AT_RISK = 51800000;
const CURRENT_PAYMENT_DAYS = 82;
const CARRYING_COST_RATE = 0.08; // 8% annual rate
const PROCUREMENT_VOLUME = 18200000;
const ACCOUNTS_AFFECTED = 12;
const CURRENT_MARGIN = 6;
const AVG_REVENUE_PER_ACCOUNT = REVENUE_AT_RISK / ACCOUNTS_AFFECTED;

export const recalculate = mutation({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    // Get interview inputs
    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!interviewInputs) {
      throw new Error(`Interview inputs not found for session: ${args.sessionId}`);
    }

    const calculatedOutputs = await ctx.db
      .query("calculatedOutputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!calculatedOutputs) {
      throw new Error(`Calculated outputs not found for session: ${args.sessionId}`);
    }

    // Get values with defaults
    const priceRecoveryTarget = interviewInputs.priceRecoveryTarget ?? 0;
    const paymentTermsTarget = interviewInputs.paymentTermsTarget ?? CURRENT_PAYMENT_DAYS;
    const customerAttritionEstimate = interviewInputs.customerAttritionEstimate ?? 0;
    const supplierDiscountAchievable = interviewInputs.supplierDiscountAchievable ?? 0;
    const volumeToSwitch = interviewInputs.volumeToSwitch ?? 0;

    // Calculate recovery amounts
    // price_recovery_aed = 51,800,000 × price_recovery_target / 100
    const priceRecoveryAed = (REVENUE_AT_RISK * priceRecoveryTarget) / 100;

    // terms_improvement_aed = (82 - payment_terms_target) × (51,800,000/365) × 0.08
    const daysSaved = Math.max(0, CURRENT_PAYMENT_DAYS - paymentTermsTarget);
    const dailyRevenue = REVENUE_AT_RISK / 365;
    const termsImprovementAed = daysSaved * dailyRevenue * CARRYING_COST_RATE;

    // supplier_savings_aed = 18,200,000 × volume_to_switch/100 × supplier_discount_achievable/100
    const supplierSavingsAed = (PROCUREMENT_VOLUME * volumeToSwitch / 100) * (supplierDiscountAchievable / 100);

    // total_annual_recovery = sum of all
    const totalAnnualRecovery = priceRecoveryAed + termsImprovementAed + supplierSavingsAed;

    // new_margin = 6 + (total_annual_recovery / 51,800,000 × 100)
    const recoveryMarginPoints = (totalAnnualRecovery / REVENUE_AT_RISK) * 100;
    const newMarginPercent = CURRENT_MARGIN + recoveryMarginPoints;

    // Attrition calculations
    // accounts_leaving = 12 × customer_attrition_estimate / 100
    const accountsLeaving = (ACCOUNTS_AFFECTED * customerAttritionEstimate) / 100;

    // revenue_lost = accounts_leaving × avg_revenue_per_account
    const revenueLost = accountsLeaving * AVG_REVENUE_PER_ACCOUNT;

    // margin_lost = revenue_lost × 0.06
    const marginLost = revenueLost * (CURRENT_MARGIN / 100);

    // Working capital freed (from payment terms improvement)
    const workingCapitalFreed = daysSaved * dailyRevenue;

    // Update calculated outputs
    await ctx.db.patch(calculatedOutputs._id, {
      priceRecoveryAed: Math.round(priceRecoveryAed),
      termsImprovementAed: Math.round(termsImprovementAed),
      supplierSavingsAed: Math.round(supplierSavingsAed),
      totalAnnualRecovery: Math.round(totalAnnualRecovery),
      newMarginPercent: Math.round(newMarginPercent * 100) / 100, // 2 decimal places
      accountsLeaving: Math.round(accountsLeaving * 100) / 100, // 2 decimal places
      revenueLost: Math.round(revenueLost),
      marginLost: Math.round(marginLost),
      workingCapitalFreed: Math.round(workingCapitalFreed),
      updatedAt: Date.now(),
    });

    return {
      success: true,
      calculations: {
        priceRecoveryAed: Math.round(priceRecoveryAed),
        termsImprovementAed: Math.round(termsImprovementAed),
        supplierSavingsAed: Math.round(supplierSavingsAed),
        totalAnnualRecovery: Math.round(totalAnnualRecovery),
        newMarginPercent: Math.round(newMarginPercent * 100) / 100,
        accountsLeaving: Math.round(accountsLeaving * 100) / 100,
        revenueLost: Math.round(revenueLost),
        marginLost: Math.round(marginLost),
        workingCapitalFreed: Math.round(workingCapitalFreed),
      },
    };
  },
});

// Get calculation summary (for what-if display)
export const getSummary = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const calculatedOutputs = await ctx.db
      .query("calculatedOutputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!calculatedOutputs || !interviewInputs) {
      return null;
    }

    return {
      inputs: {
        priceRecoveryTarget: interviewInputs.priceRecoveryTarget,
        paymentTermsTarget: interviewInputs.paymentTermsTarget,
        customerAttritionEstimate: interviewInputs.customerAttritionEstimate,
        supplierDiscountAchievable: interviewInputs.supplierDiscountAchievable,
        volumeToSwitch: interviewInputs.volumeToSwitch,
        transitionTimelineWeeks: interviewInputs.transitionTimelineWeeks,
      },
      outputs: {
        priceRecoveryAed: calculatedOutputs.priceRecoveryAed,
        termsImprovementAed: calculatedOutputs.termsImprovementAed,
        supplierSavingsAed: calculatedOutputs.supplierSavingsAed,
        totalAnnualRecovery: calculatedOutputs.totalAnnualRecovery,
        newMarginPercent: calculatedOutputs.newMarginPercent,
        accountsLeaving: calculatedOutputs.accountsLeaving,
        revenueLost: calculatedOutputs.revenueLost,
        marginLost: calculatedOutputs.marginLost,
        workingCapitalFreed: calculatedOutputs.workingCapitalFreed,
      },
      context: {
        revenueAtRisk: REVENUE_AT_RISK,
        currentMargin: CURRENT_MARGIN,
        accountsAffected: ACCOUNTS_AFFECTED,
        currentPaymentDays: CURRENT_PAYMENT_DAYS,
        procurementVolume: PROCUREMENT_VOLUME,
      },
    };
  },
});
