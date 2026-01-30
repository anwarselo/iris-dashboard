import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================================
// QUERIES
// ============================================================

export const getInputs = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();
  },
});

// ============================================================
// TRANSCRIPT MUTATIONS
// ============================================================

export const addTranscriptLine = mutation({
  args: {
    sessionId: v.string(),
    interviewType: v.string(), // "sales" | "procurement"
    speaker: v.string(), // "Iris" | "Sales Manager" | "Procurement Manager"
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      throw new Error(`Session not found: ${args.sessionId}`);
    }

    const newLine = {
      speaker: args.speaker,
      text: args.text,
      timestamp: Date.now(),
    };

    if (args.interviewType === "sales") {
      await ctx.db.patch(session._id, {
        salesTranscript: [...(session.salesTranscript || []), newLine],
        updatedAt: Date.now(),
      });
    } else if (args.interviewType === "procurement") {
      await ctx.db.patch(session._id, {
        procurementTranscript: [...(session.procurementTranscript || []), newLine],
        updatedAt: Date.now(),
      });
    }

    return { success: true, interviewType: args.interviewType };
  },
});

// ============================================================
// INPUT MUTATIONS
// ============================================================

export const saveInput = mutation({
  args: {
    sessionId: v.string(),
    field: v.string(), // "priceRecoveryTarget" | "paymentTermsTarget" | "customerAttritionEstimate" | "supplierDiscountAchievable" | "volumeToSwitch" | "transitionTimelineWeeks"
    value: v.number(),
  },
  handler: async (ctx, args) => {
    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!interviewInputs) {
      throw new Error(`Interview inputs not found for session: ${args.sessionId}`);
    }

    const validFields = [
      "priceRecoveryTarget",
      "paymentTermsTarget",
      "customerAttritionEstimate",
      "supplierDiscountAchievable",
      "volumeToSwitch",
      "transitionTimelineWeeks",
    ];

    if (!validFields.includes(args.field)) {
      throw new Error(`Invalid field: ${args.field}`);
    }

    await ctx.db.patch(interviewInputs._id, {
      [args.field]: args.value,
      updatedAt: Date.now(),
    });

    return { success: true, field: args.field, value: args.value };
  },
});

// Save notes
export const saveNotes = mutation({
  args: {
    sessionId: v.string(),
    interviewType: v.string(), // "sales" | "procurement"
    notes: v.string(),
  },
  handler: async (ctx, args) => {
    const interviewInputs = await ctx.db
      .query("interviewInputs")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!interviewInputs) {
      throw new Error(`Interview inputs not found for session: ${args.sessionId}`);
    }

    if (args.interviewType === "sales") {
      await ctx.db.patch(interviewInputs._id, {
        salesNotes: args.notes,
        updatedAt: Date.now(),
      });
    } else if (args.interviewType === "procurement") {
      await ctx.db.patch(interviewInputs._id, {
        procurementNotes: args.notes,
        updatedAt: Date.now(),
      });
    }

    return { success: true, interviewType: args.interviewType };
  },
});

// ============================================================
// INTERVIEW STATE MUTATIONS
// ============================================================

export const completeInterview = mutation({
  args: {
    sessionId: v.string(),
    interviewType: v.string(), // "sales" | "procurement"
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

    if (args.interviewType === "sales") {
      updates.salesInterviewActive = false;
      updates.salesInterviewComplete = true;
    } else if (args.interviewType === "procurement") {
      updates.procurementInterviewActive = false;
      updates.procurementInterviewComplete = true;
    }

    // Check if both interviews are complete
    const bothComplete =
      (args.interviewType === "sales" && session.procurementInterviewComplete) ||
      (args.interviewType === "procurement" && session.salesInterviewComplete);

    if (bothComplete) {
      updates.interviewMode = false;
      updates.phase = "act3_synthesis";
    }

    await ctx.db.patch(session._id, updates);

    return { success: true, interviewType: args.interviewType, bothComplete };
  },
});

// Get interview status
export const getInterviewStatus = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!session) {
      return null;
    }

    return {
      interviewMode: session.interviewMode ?? false,
      salesInterviewActive: session.salesInterviewActive ?? false,
      salesInterviewComplete: session.salesInterviewComplete ?? false,
      procurementInterviewActive: session.procurementInterviewActive ?? false,
      procurementInterviewComplete: session.procurementInterviewComplete ?? false,
      salesTranscriptLength: (session.salesTranscript || []).length,
      procurementTranscriptLength: (session.procurementTranscript || []).length,
    };
  },
});
