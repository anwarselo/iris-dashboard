import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================================
// EMAIL TEMPLATES
// ============================================================

const MAINTENANCE_EMAIL_TEMPLATE = {
  to: "ops-manager@sedarai.com",
  subject: "SMS 3000 Press — Manufacturer Diagnostic Approved",
  body: `Following my analysis of Press Line efficiency, I recommend arranging a diagnostic visit from SMS Group Field Service, Düsseldorf before proceeding with repairs.

The CEO has reviewed this recommendation and approved proceeding.

Budget pre-approved: AED 26,000
Timeline: Please coordinate with SMS Group for earliest availability within the next 30 days
Scope: Pressure-under-load testing, main ram cylinder assembly

Please submit the formal request through the standard process.
I will monitor progress and report back.

— Iris
Executive Assistant to the CEO
Pacific Horizon Industrial Group`,
};

const MARGIN_MEETING_EMAIL_TEMPLATE = (meetingType: string, date: string, time: string) => ({
  to: "sales@sedarai.com, procurement@sedarai.com",
  subject: "Meeting Request — Customer Account Margin Review",
  body: `The CEO has requested a ${meetingType} meeting to discuss the margin performance of our top 12 customer accounts.

Date: ${date}
Time: ${time}
Duration: 90 minutes
Location: Executive Conference Room

CONTEXT:
These 12 accounts represent 34% of revenue but are operating at 6% margin — down from 32% four years ago. The gap represents AED 13.5 million in annual profit erosion.

I have conducted preliminary interviews with both of you to understand the context. The CEO has reviewed these findings.

PLEASE COME PREPARED TO DISCUSS:

Sales Manager:
- Options for price adjustment conversations with key accounts
- Payment term renegotiation approach
- Account-by-account assessment of relationship strength

Procurement Manager:
- Competitive supplier alternatives and their pricing
- Timeline for supplier qualification process
- Volume transition plan if alternative is selected

This meeting will determine our strategy for margin recovery across both customer pricing and supplier costs.

— Iris
Executive Assistant to the CEO
Pacific Horizon Industrial Group`,
});

// ============================================================
// QUERIES
// ============================================================

export const getDraft = query({
  args: {
    sessionId: v.string(),
    emailType: v.string(), // "maintenance" | "margin_meeting"
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("emails")
      .withIndex("by_type", (q) =>
        q.eq("sessionId", args.sessionId).eq("type", args.emailType)
      )
      .first();
  },
});

export const getAllEmails = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("emails")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .collect();
  },
});

// ============================================================
// MUTATIONS
// ============================================================

export const createDraft = mutation({
  args: {
    sessionId: v.string(),
    emailType: v.string(), // "maintenance" | "margin_meeting"
  },
  handler: async (ctx, args) => {
    // Check if draft already exists
    const existing = await ctx.db
      .query("emails")
      .withIndex("by_type", (q) =>
        q.eq("sessionId", args.sessionId).eq("type", args.emailType)
      )
      .first();

    if (existing) {
      return { success: true, emailId: existing.emailId, exists: true };
    }

    // Get session for meeting details
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    let template;
    if (args.emailType === "maintenance") {
      template = MAINTENANCE_EMAIL_TEMPLATE;
    } else if (args.emailType === "margin_meeting") {
      const meetingType = session?.meetingType || "joint";
      const date = session?.meetingDate || "Next week";
      const time = session?.meetingTime || "10:00 AM";
      template = MARGIN_MEETING_EMAIL_TEMPLATE(meetingType, date, time);
    } else {
      throw new Error(`Unknown email type: ${args.emailType}`);
    }

    const emailId = `email-${args.emailType}-${Date.now()}`;

    await ctx.db.insert("emails", {
      sessionId: args.sessionId,
      emailId: emailId,
      type: args.emailType,
      to: template.to,
      subject: template.subject,
      body: template.body,
      status: "draft",
      sentAt: undefined,
      resendId: undefined,
    });

    // Also add to session's emailDrafts array for UI convenience
    if (session) {
      const newDraft = {
        id: emailId,
        type: args.emailType,
        to: template.to,
        subject: template.subject,
        body: template.body,
        status: "draft",
      };

      await ctx.db.patch(session._id, {
        emailDrafts: [...(session.emailDrafts || []), newDraft],
        updatedAt: Date.now(),
      });
    }

    return { success: true, emailId: emailId, exists: false };
  },
});

export const updateDraft = mutation({
  args: {
    sessionId: v.string(),
    emailType: v.string(),
    field: v.string(), // "to" | "subject" | "body"
    value: v.string(),
  },
  handler: async (ctx, args) => {
    const email = await ctx.db
      .query("emails")
      .withIndex("by_type", (q) =>
        q.eq("sessionId", args.sessionId).eq("type", args.emailType)
      )
      .first();

    if (!email) {
      throw new Error(`Email draft not found: ${args.emailType}`);
    }

    const validFields = ["to", "subject", "body"];
    if (!validFields.includes(args.field)) {
      throw new Error(`Invalid field: ${args.field}`);
    }

    await ctx.db.patch(email._id, {
      [args.field]: args.value,
    });

    // Also update in session's emailDrafts array
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (session && session.emailDrafts) {
      const updatedDrafts = session.emailDrafts.map((draft) => {
        if (draft.type === args.emailType) {
          return { ...draft, [args.field]: args.value };
        }
        return draft;
      });

      await ctx.db.patch(session._id, {
        emailDrafts: updatedDrafts,
        updatedAt: Date.now(),
      });
    }

    return { success: true, field: args.field };
  },
});

export const markSent = mutation({
  args: {
    sessionId: v.string(),
    emailType: v.string(),
    resendId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const email = await ctx.db
      .query("emails")
      .withIndex("by_type", (q) =>
        q.eq("sessionId", args.sessionId).eq("type", args.emailType)
      )
      .first();

    if (!email) {
      throw new Error(`Email not found: ${args.emailType}`);
    }

    await ctx.db.patch(email._id, {
      status: "sent",
      sentAt: Date.now(),
      resendId: args.resendId,
    });

    // Also update in session's emailDrafts array
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (session && session.emailDrafts) {
      const updatedDrafts = session.emailDrafts.map((draft) => {
        if (draft.type === args.emailType) {
          return { ...draft, status: "sent" };
        }
        return draft;
      });

      await ctx.db.patch(session._id, {
        emailDrafts: updatedDrafts,
        updatedAt: Date.now(),
      });
    }

    return { success: true, emailType: args.emailType };
  },
});

// Update email body with specific edits (for voice commands like "change 30 days to 2 weeks")
export const applyEdit = mutation({
  args: {
    sessionId: v.string(),
    emailType: v.string(),
    findText: v.string(),
    replaceText: v.string(),
  },
  handler: async (ctx, args) => {
    const email = await ctx.db
      .query("emails")
      .withIndex("by_type", (q) =>
        q.eq("sessionId", args.sessionId).eq("type", args.emailType)
      )
      .first();

    if (!email) {
      throw new Error(`Email not found: ${args.emailType}`);
    }

    const newBody = email.body.replace(args.findText, args.replaceText);

    await ctx.db.patch(email._id, {
      body: newBody,
    });

    // Also update in session's emailDrafts array
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (session && session.emailDrafts) {
      const updatedDrafts = session.emailDrafts.map((draft) => {
        if (draft.type === args.emailType) {
          return { ...draft, body: newBody };
        }
        return draft;
      });

      await ctx.db.patch(session._id, {
        emailDrafts: updatedDrafts,
        updatedAt: Date.now(),
      });
    }

    return { success: true, edited: true };
  },
});
