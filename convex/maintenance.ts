import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================================
// QUERIES
// ============================================================

export const get = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("maintenance")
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
    scenario: v.string(), // "diagnostic_only" | "full_repair" | "skip_diagnostic" | "delay_3mo" | "delay_6mo" | "do_nothing" | "new_machine" | "outsource" | "shutdown"
  },
  handler: async (ctx, args) => {
    const maintenance = await ctx.db
      .query("maintenance")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!maintenance) {
      throw new Error(`Maintenance data not found for session: ${args.sessionId}`);
    }

    let whatIfResults;

    switch (args.scenario) {
      case "diagnostic_only":
        // Scenario A: Approve diagnostic only
        whatIfResults = {
          scenarioName: "Diagnostic Only",
          totalCost: maintenance.diagnosticCost, // 26,000
          annualImpact: 0, // No immediate impact, just information gathering
          recommendation: "Recommended first step. Low risk, high information value.",
          details: {
            investment: maintenance.diagnosticCost,
            timeline: "2-3 weeks + 2 days",
            risk: "None",
            outcome: "Certainty about root cause",
            expectedConfirmation: maintenance.confidencePercent, // 87%
          },
        };
        break;

      case "full_repair":
        // Scenario B: Full repair after diagnostic confirms seals
        whatIfResults = {
          scenarioName: "Full Repair (After Diagnostic)",
          totalCost: maintenance.fullRepairCost, // 1,861,000
          annualImpact: maintenance.annualLoss, // 2,300,000 recovered
          recommendation: "Proceed if diagnostic confirms seal degradation.",
          details: {
            diagnostic: maintenance.diagnosticCost,
            parts: maintenance.partsCost,
            labor: maintenance.laborCost,
            downtime: maintenance.downtimeCost,
            efficiencyRestored: `${maintenance.currentEfficiency}% → ${maintenance.expectedEfficiencyAfterRepair}%`,
            annualSavings: maintenance.annualLoss,
            paybackPeriod: `${maintenance.paybackMonths} months`,
            threeYearROI: `${maintenance.threeYearROI}%`,
          },
        };
        break;

      case "skip_diagnostic":
        // Scenario C: Skip diagnostic, repair immediately
        const wrongDiagnosisCost = 635000 + 150000; // Parts/labor + additional investigation
        // Calculate expected costs for comparison
        const _expectedCostWithDiagnostic = maintenance.fullRepairCost * 0.87 +
          (wrongDiagnosisCost + maintenance.fullRepairCost) * 0.13;
        void _expectedCostWithDiagnostic; // Suppress unused warning (used in details below)

        whatIfResults = {
          scenarioName: "Skip Diagnostic — Repair Immediately",
          totalCost: 1984500, // Expected cost without diagnostic
          annualImpact: maintenance.annualLoss,
          recommendation: "Not recommended. Diagnostic provides 13:1 return on investment.",
          details: {
            savingsFromSkipping: maintenance.diagnosticCost,
            wrongDiagnosisRisk: 13, // %
            expectedCostIfWrong: wrongDiagnosisCost,
            expectedCostWithDiagnostic: 1641950,
            expectedCostWithoutDiagnostic: 1984500,
            valueOfDiagnostic: 342550,
          },
        };
        break;

      case "delay_3mo":
        // Scenario D: Delay 3 months
        const delayMonths3 = 3;
        const additionalLoss3 = maintenance.monthlyLoss * delayMonths3; // 575,000

        whatIfResults = {
          scenarioName: "Delay 3 Months",
          totalCost: maintenance.fullRepairCost + additionalLoss3,
          annualImpact: maintenance.annualLoss,
          recommendation: "Not recommended. Each month costs AED 192,000.",
          details: {
            additionalLoss: additionalLoss3,
            totalProjectCost: maintenance.fullRepairCost + additionalLoss3,
            costBreakdown: [
              { delay: "0 months", additionalLoss: 0, totalCost: maintenance.fullRepairCost },
              { delay: "1 month", additionalLoss: 192000, totalCost: maintenance.fullRepairCost + 192000 },
              { delay: "2 months", additionalLoss: 383000, totalCost: maintenance.fullRepairCost + 383000 },
              { delay: "3 months", additionalLoss: 575000, totalCost: maintenance.fullRepairCost + 575000 },
              { delay: "6 months", additionalLoss: 1150000, totalCost: maintenance.fullRepairCost + 1150000 },
              { delay: "12 months", additionalLoss: 2300000, totalCost: maintenance.fullRepairCost + 2300000 },
            ],
          },
        };
        break;

      case "delay_6mo":
        // Scenario D variant: Delay 6 months
        const delayMonths6 = 6;
        const additionalLoss6 = maintenance.monthlyLoss * delayMonths6;

        whatIfResults = {
          scenarioName: "Delay 6 Months",
          totalCost: maintenance.fullRepairCost + additionalLoss6,
          annualImpact: maintenance.annualLoss,
          recommendation: "Strongly not recommended. Significant financial and risk exposure.",
          details: {
            additionalLoss: additionalLoss6,
            totalProjectCost: maintenance.fullRepairCost + additionalLoss6,
            increasedFailureRisk: "Cumulative risk increases significantly",
          },
        };
        break;

      case "do_nothing":
        // Scenario E: Do nothing (monitor only)
        const year1Loss = 2300000;
        const year2Loss = 2800000; // Efficiency drops to ~75%
        const year3Loss = 3300000; // Efficiency drops to ~70%
        const cumulativeLoss = year1Loss + year2Loss + year3Loss;

        whatIfResults = {
          scenarioName: "Do Nothing (Monitor Only)",
          totalCost: cumulativeLoss, // 8.4M over 3 years
          annualImpact: year1Loss,
          recommendation: "Not recommended. Doing nothing is the most expensive option.",
          details: {
            projections: [
              { year: 2026, efficiency: 80, annualLoss: year1Loss, cumulativeLoss: year1Loss, failureRisk: 15 },
              { year: 2027, efficiency: 75, annualLoss: year2Loss, cumulativeLoss: year1Loss + year2Loss, failureRisk: 35 },
              { year: 2028, efficiency: 70, annualLoss: year3Loss, cumulativeLoss: cumulativeLoss, failureRisk: 55 },
            ],
            catastrophicExposure: {
              minCost: maintenance.catastrophicFailureCostMin,
              maxCost: maintenance.catastrophicFailureCostMax,
            },
          },
        };
        break;

      case "new_machine":
        // Scenario F: Buy a new machine
        const newMachineEfficiency = 98;
        const annualBenefitNew = 2760000; // Vs current state
        void newMachineEfficiency; // Suppress unused warning

        whatIfResults = {
          scenarioName: "Buy New Machine",
          totalCost: maintenance.newMachineCost, // 33,930,000
          annualImpact: annualBenefitNew,
          recommendation: "Not financially justified. Repair provides better ROI.",
          details: {
            comparison: {
              repair: {
                investment: maintenance.fullRepairCost,
                efficiencyAchieved: maintenance.expectedEfficiencyAfterRepair,
                annualBenefit: maintenance.annualLoss,
                paybackMonths: maintenance.paybackMonths,
                equipmentAge: "9 years",
                remainingLife: "11-16 years",
              },
              replace: {
                investment: maintenance.newMachineCost,
                efficiencyAchieved: newMachineEfficiency,
                annualBenefit: annualBenefitNew,
                paybackYears: maintenance.newMachinePaybackYears,
                equipmentAge: "0 years",
                remainingLife: "20-25 years",
              },
            },
            when: "Only justified if multiple major systems failing, need additional capacity, or significant tax incentives",
          },
        };
        break;

      case "outsource":
        // Scenario G: Outsource lost production
        const lostCapacityKg = 3041280; // 20% of annual output
        const inHouseMarginPerKg = maintenance.sellingPricePerKg - maintenance.inHouseCostPerKg;
        const outsourcedMarginPerKg = maintenance.sellingPricePerKg - maintenance.outsourcedCostPerKg;
        const inHouseProfit = lostCapacityKg * inHouseMarginPerKg;
        const outsourcedProfit = lostCapacityKg * outsourcedMarginPerKg;
        const annualMarginLoss = inHouseProfit - outsourcedProfit;

        whatIfResults = {
          scenarioName: "Outsource Lost Production",
          totalCost: annualMarginLoss, // ~4,044,902 annually
          annualImpact: annualMarginLoss,
          recommendation: "Only viable as short-term bridge during repair. Not a permanent solution.",
          details: {
            costComparison: {
              inHouseCostPerKg: maintenance.inHouseCostPerKg,
              outsourcedCostPerKg: maintenance.outsourcedCostPerKg,
              sellingPricePerKg: maintenance.sellingPricePerKg,
              inHouseMarginPerKg: inHouseMarginPerKg,
              inHouseMarginPercent: ((inHouseMarginPerKg / maintenance.sellingPricePerKg) * 100).toFixed(1),
              outsourcedMarginPerKg: outsourcedMarginPerKg,
              outsourcedMarginPercent: ((outsourcedMarginPerKg / maintenance.sellingPricePerKg) * 100).toFixed(1),
            },
            annualImpact: {
              lostVolumeKg: lostCapacityKg,
              marginIfProducedInHouse: inHouseProfit,
              marginIfOutsourced: outsourcedProfit,
              annualMarginLoss: annualMarginLoss,
            },
            comparison: `6.5x more expensive than repairing the machine on annualized basis`,
          },
        };
        break;

      case "shutdown":
        // Scenario H: Shut down the press
        const lostRevenue = 103000000; // Full press revenue
        const lostContributionMargin = 24700000;
        const fixedCostsStillIncurred = 8400000;
        const netAnnualLoss = 33100000;

        whatIfResults = {
          scenarioName: "Shut Down the Press",
          totalCost: netAnnualLoss,
          annualImpact: netAnnualLoss,
          recommendation: "Not viable. Shutdown is AED 30.8 million worse than operating at reduced efficiency.",
          details: {
            lostProduction: "12,165 tons per year",
            lostRevenue: lostRevenue,
            lostContributionMargin: lostContributionMargin,
            fixedCostsStillIncurred: fixedCostsStillIncurred,
            netAnnualLoss: netAnnualLoss,
            comparison: {
              operateAt80Percent: -maintenance.annualLoss,
              shutDownCompletely: -netAnnualLoss,
              difference: -(netAnnualLoss - maintenance.annualLoss),
            },
            onlyViableWhen: "Machine is completely non-functional, represents a safety hazard, or repair is impossible",
          },
        };
        break;

      default:
        throw new Error(`Unknown scenario: ${args.scenario}`);
    }

    // Update maintenance record with what-if results
    await ctx.db.patch(maintenance._id, {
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
    const maintenance = await ctx.db
      .query("maintenance")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (maintenance) {
      await ctx.db.patch(maintenance._id, {
        activeWhatIf: undefined,
        whatIfResults: undefined,
      });
    }

    return { success: true };
  },
});
