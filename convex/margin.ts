import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================================
// QUERIES
// ============================================================

export const get = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("margin")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();
  },
});

// ============================================================
// WHAT-IF SCENARIOS
// ============================================================

export const calculateWhatIf = mutation({
  args: {
    sessionId: v.string(),
    scenario: v.string(), // "no_price_recovery" | "no_supplier_savings" | "customers_leave" | "different_price_target" | "aggressive_price" | "payment_terms_only" | "do_nothing"
    overrideValue: v.optional(v.number()), // Used for "different_price_target" scenario
  },
  handler: async (ctx, args) => {
    const margin = await ctx.db
      .query("margin")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!margin) {
      throw new Error(`Margin data not found for session: ${args.sessionId}`);
    }

    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    // Get current values (use defaults if not set)
    const priceRecoveryTarget = interviewInputs?.priceRecoveryTarget ?? 7;
    const paymentTermsTarget = interviewInputs?.paymentTermsTarget ?? 45;
    const supplierDiscountAchievable = interviewInputs?.supplierDiscountAchievable ?? 10;
    const volumeToSwitch = interviewInputs?.volumeToSwitch ?? 40;
    const customerAttritionEstimate = interviewInputs?.customerAttritionEstimate ?? 15;

    // Base calculations (from full recovery scenario)
    const baseRevenue = margin.revenueAtRisk; // 51,800,000
    const baseProcurement = margin.annualProcurementVolume; // 18,200,000

    const basePriceRecoveryAed = (baseRevenue * priceRecoveryTarget) / 100;
    const baseTermsImprovementAed = ((margin.currentPaymentDays - paymentTermsTarget) * (baseRevenue / 365) * 0.08);
    const baseSupplierSavingsAed = (baseProcurement * (volumeToSwitch / 100) * (supplierDiscountAchievable / 100));
    const baseTotalRecovery = basePriceRecoveryAed + baseTermsImprovementAed + baseSupplierSavingsAed;
    const baseNewMargin = margin.currentMargin + (baseTotalRecovery / baseRevenue * 100);

    let whatIfResults;

    switch (args.scenario) {
      case "no_price_recovery":
        // What if customers refuse any price increase?
        const recoveryNoPrice = baseTermsImprovementAed + baseSupplierSavingsAed;
        const newMarginNoPrice = margin.currentMargin + (recoveryNoPrice / baseRevenue * 100);

        whatIfResults = {
          scenarioName: "No Price Recovery",
          totalRecovery: recoveryNoPrice,
          newMargin: newMarginNoPrice,
          details: {
            priceRecoveryAed: 0,
            termsImprovementAed: baseTermsImprovementAed,
            supplierSavingsAed: baseSupplierSavingsAed,
            currentMargin: margin.currentMargin,
            newMargin: newMarginNoPrice,
            lostOpportunity: basePriceRecoveryAed,
            recommendation: "This is why we need to pursue both sides. Sales and procurement together.",
          },
        };
        break;

      case "no_supplier_savings":
        // What if suppliers won't negotiate or match competitor pricing?
        const recoveryNoSupplier = basePriceRecoveryAed + baseTermsImprovementAed;
        const newMarginNoSupplier = margin.currentMargin + (recoveryNoSupplier / baseRevenue * 100);

        whatIfResults = {
          scenarioName: "No Supplier Savings",
          totalRecovery: recoveryNoSupplier,
          newMargin: newMarginNoSupplier,
          details: {
            priceRecoveryAed: basePriceRecoveryAed,
            termsImprovementAed: baseTermsImprovementAed,
            supplierSavingsAed: 0,
            currentMargin: margin.currentMargin,
            newMargin: newMarginNoSupplier,
            lostOpportunity: baseSupplierSavingsAed,
            recommendation: "Still meaningful, but you're leaving significant savings on the table if you don't pursue competitive bidding.",
          },
        };
        break;

      case "customers_leave":
        // What if customers walk away when we raise prices?
        const accountsLeaving = Math.round((margin.accountsAffected * customerAttritionEstimate) / 100);
        const avgRevenuePerAccount = baseRevenue / margin.accountsAffected;
        const revenueLost = accountsLeaving * avgRevenuePerAccount;
        const marginLost = revenueLost * (margin.currentMargin / 100);
        const standardMargin = 28; // Company standard margin
        const newCustomerMargin = revenueLost * (standardMargin / 100);
        const netGainFromReplacement = newCustomerMargin - marginLost;

        whatIfResults = {
          scenarioName: "Customers Leave",
          totalRecovery: baseTotalRecovery - marginLost,
          newMargin: baseNewMargin,
          details: {
            attritionRate: customerAttritionEstimate,
            accountsLeaving: accountsLeaving,
            revenueLost: revenueLost,
            marginLostAt6Percent: marginLost,
            standardMargin: standardMargin,
            marginIfReplacedAt28Percent: newCustomerMargin,
            netGainFromReplacement: netGainFromReplacement,
            keyInsight: `Losing a ${margin.currentMargin}% margin account and replacing it with a ${standardMargin}% margin account is a net gain of ${standardMargin - margin.currentMargin} percentage points on that revenue.`,
          },
        };
        break;

      case "different_price_target":
        // What if we can only get X% instead of target?
        const altPriceTarget = args.overrideValue ?? 3;
        const altPriceRecoveryAed = (baseRevenue * altPriceTarget) / 100;
        const altTotalRecovery = altPriceRecoveryAed + baseTermsImprovementAed + baseSupplierSavingsAed;
        const altNewMargin = margin.currentMargin + (altTotalRecovery / baseRevenue * 100);
        const valuePerPoint = baseRevenue / 100; // AED 518,000 per percentage point

        whatIfResults = {
          scenarioName: `${altPriceTarget}% Price Recovery`,
          totalRecovery: altTotalRecovery,
          newMargin: altNewMargin,
          details: {
            priceRecoveryTarget: altPriceTarget,
            priceRecoveryAed: altPriceRecoveryAed,
            termsImprovementAed: baseTermsImprovementAed,
            supplierSavingsAed: baseSupplierSavingsAed,
            currentMargin: margin.currentMargin,
            newMargin: altNewMargin,
            valuePerPoint: valuePerPoint,
            note: `Every percentage point of price recovery is worth AED ${valuePerPoint.toLocaleString()} per year on these accounts.`,
          },
        };
        break;

      case "aggressive_price":
        // What if we push for 10%?
        const aggressivePriceTarget = 10;
        const aggressivePriceRecoveryAed = (baseRevenue * aggressivePriceTarget) / 100;
        const aggressiveTotalRecovery = aggressivePriceRecoveryAed + baseTermsImprovementAed + baseSupplierSavingsAed;
        const aggressiveNewMargin = margin.currentMargin + (aggressiveTotalRecovery / baseRevenue * 100);

        whatIfResults = {
          scenarioName: "Aggressive Price Recovery (10%)",
          totalRecovery: aggressiveTotalRecovery,
          newMargin: aggressiveNewMargin,
          details: {
            priceRecoveryTarget: aggressivePriceTarget,
            priceRecoveryAed: aggressivePriceRecoveryAed,
            termsImprovementAed: baseTermsImprovementAed,
            supplierSavingsAed: baseSupplierSavingsAed,
            currentMargin: margin.currentMargin,
            newMargin: aggressiveNewMargin,
            warning: `Attrition risk increases. You may lose more than ${customerAttritionEstimate}%.`,
            recommendation: `The Sales Manager suggested ${priceRecoveryTarget}% as achievable. Pushing beyond that may cost you customers whose lifetime value exceeds the margin recovery.`,
          },
        };
        break;

      case "payment_terms_only":
        // What if we only focus on payment terms?
        const workingCapitalFreed = ((margin.currentPaymentDays - paymentTermsTarget) * (baseRevenue / 365));
        const termsOnlyImprovement = baseTermsImprovementAed;
        const termsOnlyNewMargin = margin.currentMargin + (termsOnlyImprovement / baseRevenue * 100);

        whatIfResults = {
          scenarioName: "Payment Terms Only",
          totalRecovery: termsOnlyImprovement,
          newMargin: termsOnlyNewMargin,
          details: {
            paymentTermsFrom: margin.currentPaymentDays,
            paymentTermsTo: paymentTermsTarget,
            daysSaved: margin.currentPaymentDays - paymentTermsTarget,
            workingCapitalFreed: workingCapitalFreed,
            annualCarryingCostSaved: termsOnlyImprovement,
            currentMargin: margin.currentMargin,
            newMargin: termsOnlyNewMargin,
            recommendation: "It helps, but it's the smallest lever. Payment terms alone won't recover your margin. You need pricing and procurement action too.",
          },
        };
        break;

      case "do_nothing":
        // What if we do nothing?
        const year1Margin = margin.currentMargin;
        const year1Profit = baseRevenue * (year1Margin / 100);
        const year2Margin = 5; // Continued erosion
        const year2Profit = baseRevenue * (year2Margin / 100);
        const year3Margin = 4; // Further erosion
        const year3Profit = baseRevenue * (year3Margin / 100);
        const historicalProfit = baseRevenue * (margin.historicalMargin / 100);
        const threeYearGap = (historicalProfit * 3) - (year1Profit + year2Profit + year3Profit);

        whatIfResults = {
          scenarioName: "Do Nothing",
          totalRecovery: 0,
          newMargin: margin.currentMargin,
          details: {
            projections: [
              { year: 2026, margin: year1Margin, profit: year1Profit, gap: historicalProfit - year1Profit },
              { year: 2027, margin: year2Margin, profit: year2Profit, gap: historicalProfit - year2Profit },
              { year: 2028, margin: year3Margin, profit: year3Profit, gap: historicalProfit - year3Profit },
            ],
            threeYearCumulativeGap: threeYearGap,
            historicalMargin: margin.historicalMargin,
            historicalProfit: historicalProfit,
            warning: "Doing nothing is not neutral. The erosion continues.",
          },
        };
        break;

      default:
        throw new Error(`Unknown scenario: ${args.scenario}`);
    }

    // Update margin record with what-if results
    await ctx.db.patch(margin._id, {
      activeWhatIf: args.scenario,
      whatIfResults: whatIfResults,
    });

    return { success: true, result: whatIfResults };
  },
});

// Clear what-if
export const clearWhatIf = mutation({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const margin = await ctx.db
      .query("margin")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (margin) {
      await ctx.db.patch(margin._id, {
        activeWhatIf: undefined,
        whatIfResults: undefined,
      });
    }

    return { success: true };
  },
});
