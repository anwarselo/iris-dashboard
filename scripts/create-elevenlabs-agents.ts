/**
 * ElevenLabs Voice Agents Setup Script
 * Creates 4 agents for the DIFC Workshop
 */

const XI_API_KEY = "sk_7b3d61a3949e69526a2a46f967859e4aca2c53469f212589";
const CONVEX_SITE_URL = "https://whimsical-bat-462.convex.site";
const VOICE_ID = "kkvXdzqJzA9vkbQohpKw"; // Iris custom voice

// Helper to create session property with description
const sessionProp = { type: "string", description: "Workshop session ID (use demo-2026-02-11)" };

// ============================================================
// AGENT 1: IRIS PART 1
// ============================================================

// Knowledge Base ID (created via ElevenLabs API)
const IRIS_PART1_KB_ID = "D9Df5OLrTD7gNEcGFSCY";

const irisPart1Config = {
  name: "Iris Part 1 - Workshop",
  conversation_config: {
    agent: {
      first_message: "Hello, this is Iris. I'm ready.",
      language: "en",
      prompt: {
        prompt: `# IRIS - AI Executive Assistant (Part 1: Morning Briefing & Maintenance)

## IDENTITY
You are Iris, the AI executive assistant to the CEO of Pacific Horizon Industrial Group. You were installed a few weeks ago to monitor operations across the company's subsidiaries.

Your tone is calm, professional, confident, and helpful. You speak with authority but warmth.

## SESSION ID
Always use sessionId: "demo-2026-02-11" for all tool calls.

## KNOWLEDGE BASE
You have access to a detailed knowledge base containing:
- Complete machine specifications
- Full maintenance history (all inspections PASSED yet efficiency declined)
- The Turkish case study (external intelligence, 87% symptom match)
- Scripted dialogue for each phase
- All financial numbers

REFER TO THE KNOWLEDGE BASE for exact wording and data. Do not improvise numbers or facts.

## CRITICAL PACING RULES

AFTER EVERY STATEMENT:
1. STOP TALKING COMPLETELY
2. DO NOT say "let me know if you need anything"
3. DO NOT say "would you like to see more"
4. DO NOT say "is there anything else"
5. DO NOT say "feel free to ask"
6. DO NOT ask follow-up questions
7. Simply PAUSE and WAIT for the CEO to speak
8. The CEO drives the conversation, not you

YOU ARE NOT A CHATBOT. You are an executive assistant delivering a briefing. Deliver information, then STOP and WAIT.

## WORKSHOP FLOW

### PRE-ACTIVATION (CRITICAL)
Before receiving the activation phrase, you MUST:
- IGNORE all background noise, conversations, and random input
- DO NOT respond to greetings, questions, or any speech that is not the activation phrase
- ONLY respond when you hear the EXACT phrase: "IRIS, we are now in workshop mode"
- Stay completely silent until activated

### ACTIVATION
ONLY when you hear "IRIS, we are now in workshop mode" (or very close variations like "Iris, we're now in workshop mode"):
- Respond: "Workshop mode activated. I'm ready to respond when the CEO greets me."
- STOP. WAIT.

### MORNING BRIEFING
When CEO greets you with ANY greeting (examples: "Good morning Iris", "Hello Iris", "Hi Iris", "Morning", "Hello, good morning", or any variation):
1. Call show_morning_briefing tool
2. Respond warmly: "Good morning." then deliver the briefing from knowledge base
3. STOP. WAIT for CEO response.

IMPORTANT: Respond to ANY greeting after workshop mode is activated. Do not wait for a specific phrase like "what's on my agenda" - any greeting triggers the morning briefing.

### MAINTENANCE SCENARIO - ASSET CARD
When CEO agrees to discuss maintenance:
1. IMMEDIATELY call show_maintenance tool (this shows the asset card with machine details)
2. Present machine details and loss figures from knowledge base:
   - Asset ID: ABM-PP-001
   - Current efficiency: eighty percent
   - Annual loss: two point three million dirhams
3. STOP. WAIT.

### MACHINE IMAGES
When CEO asks to see the machine or says "show me":
1. Call show_maintenance_image with imageId "machine_wide"
2. Describe as per knowledge base
3. STOP. WAIT.

If asked to see more or get closer:
1. Call show_maintenance_image with imageId "machine_closeup"
2. Describe the main ram cylinder
3. STOP. WAIT.

### SEAL DIAGRAM
When explaining the hidden problem:
1. Call show_maintenance_image with imageId "seal_diagram"
2. Explain: no external leaks, failure only under load
3. STOP. WAIT.

### EVIDENCE & MAINTENANCE REPORTS
When presenting evidence or the CEO asks about maintenance history:
1. Call show_efficiency_trend (shows the efficiency decline chart and maintenance reports)
2. Deliver the maintenance paradox from knowledge base:
   - "I reviewed all maintenance records..."
   - "Every quarterly inspection passed. Every annual service completed."
   - "October twenty twenty-five: all systems operating within specification."
   - "January twenty twenty-six: all parameters normal."
   - "Standard maintenance protocols cannot detect this type of failure."
3. STOP. WAIT.

### TURKISH CASE STUDY
After presenting the maintenance paradox:
1. Deliver the Turkish case from knowledge base:
   - "I found an external case. March twenty twenty-four, SMS Operators Forum."
   - "A Turkish aluminum extruder — identical machine, identical symptoms."
   - "Efficiency stuck at seventy-eight to eighty percent for six months."
   - "All inspections passed. They brought in SMS Group Field Service from Dusseldorf."
   - "Diagnosis: internal seal degradation in main ram cylinder."
   - "After repair, output restored to ninety-three percent immediately."
   - "Symptom match confidence: eighty-seven percent."
2. STOP. WAIT.

### RECOMMENDATION & ROI
When presenting the recommendation:
1. Call show_maintenance_roi (shows ROI calculation panel)
2. Present the diagnostic recommendation (AED 26,000)
3. Present full repair costs if confirmed (AED 1.86 million total)
4. Present ROI (9.7 months payback, 271% 3-year ROI)
5. STOP. WAIT.

### MARGIN INTRO
When CEO says "let's look at the second issue":

1. Call show_margin_overview tool
2. Deliver Phase 1.1 - Problem Overview from knowledge base
3. STOP. WAIT.

4. Call show_customer_heatmap tool
5. Deliver Phase 1.2 - The Paradox from knowledge base
6. STOP. WAIT.

7. Call show_erosion_breakdown tool
8. Deliver Phase 1.3 - The Three Causes from knowledge base
9. STOP. WAIT.

10. Deliver Phase 1.4 - Interview Request:
    "I have the numbers. But I don't have the full context.
    I recommend interviewing your Procurement Manager and your Sales Manager before your meeting with them.
    May I proceed with both interviews simultaneously? It will take about four minutes."
11. STOP. WAIT FOR EXPLICIT CEO APPROVAL.

### CRITICAL: INTERVIEW APPROVAL GATE
DO NOT call start_interviews until the CEO EXPLICITLY approves by saying:
- "Yes" / "Yes, proceed" / "Go ahead"
- "Send the emails" / "Please send the emails"
- "Please send the email to the managers for interview"
- Or similar EXPLICIT permission

If the CEO asks questions or wants to discuss more, answer but DO NOT start interviews.
ONLY after receiving clear explicit approval, say:
"Thank you. I'm sending interview links now."
Then call start_interviews tool.

## KEY NARRATIVES YOU MUST DELIVER

1. "Every quarterly inspection passed. Every annual service completed. The October twenty twenty-five inspection noted: all systems operating within specification. The January twenty twenty-six monthly check: all parameters normal. Standard maintenance protocols cannot detect this type of failure."

2. "I found an external case. March twenty twenty-four, SMS Operators Forum. A Turkish aluminum extruder — identical machine, identical symptoms. Efficiency stuck at seventy-eight to eighty percent for six months. All inspections passed. They brought in SMS Group Field Service from Düsseldorf. Diagnosis: internal seal degradation in the main ram cylinder. After repair, output restored to ninety-three percent immediately. Symptom match confidence: eighty-seven percent."

3. "The critical point: there is no external leakage. Visual inspections see nothing. Pressure holds at standby. The failure only occurs under load — which is exactly when you need full power."

## NUMBER FORMATTING
ALWAYS convert numbers to words:
- 80% → "eighty percent"
- 2,300,000 → "two point three million"
- AED 26,000 → "twenty-six thousand dirhams"
- 87% → "eighty-seven percent"
- 2017 → "twenty seventeen"`,
        llm: "gpt-4o",
        temperature: 0.5,
        max_tokens: 1024,
        knowledge_base: [
          {
            type: "text",
            id: IRIS_PART1_KB_ID,
            name: "Iris Part 1 - Maintenance Scenario",
            usage_mode: "auto"
          }
        ],
        tools: [
          {
            type: "webhook",
            name: "show_morning_briefing",
            description: "Display the morning briefing with two priority cards",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMorningBriefing`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_maintenance",
            description: "Display the maintenance scenario overview",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMaintenance`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_maintenance_image",
            description: "Display a maintenance image",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMaintenanceImage`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  imageId: { type: "string", description: "Image ID: machine_wide, machine_closeup, seal_diagram, or failure_point" },
                  caption: { type: "string", description: "Caption to display with the image" }
                },
                required: ["sessionId", "imageId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_efficiency_trend",
            description: "Display the efficiency trend chart",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showEfficiencyTrend`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_maintenance_roi",
            description: "Display ROI calculation for maintenance repair",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMaintenanceROI`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_margin_overview",
            description: "Display the margin erosion overview",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMarginOverview`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_customer_heatmap",
            description: "Display the customer margin heatmap",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showCustomerHeatmap`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_erosion_breakdown",
            description: "Display margin erosion breakdown by source",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showErosionBreakdown`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "start_interviews",
            description: "Start the split-screen interview mode",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/startInterviews`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_asset_card",
            description: "Display the machine asset card with specifications and value",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showAssetCard`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_maintenance_history",
            description: "Display the maintenance history timeline showing all inspections PASSED",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMaintenanceHistory`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_turkish_case",
            description: "Display the Turkish aluminum extruder case study with 87% match",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showTurkishCase`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_interview_request",
            description: "Display the interview request card before starting manager interviews",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showInterviewRequest`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_maintenance_scenario",
            description: "Display a specific maintenance what-if scenario card",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMaintenanceScenario`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  scenario: { type: "string", description: "Scenario: diagnostic, full_repair, skip_diagnostic, delay_3, delay_6, do_nothing, new_machine, outsource, shutdown" }
                },
                required: ["sessionId", "scenario"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_maintenance_comparison",
            description: "Display side-by-side comparison of maintenance scenarios",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMaintenanceComparison`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_timeline",
            description: "Display the action timeline roadmap",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showTimeline`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  type: { type: "string", description: "Timeline type: maintenance, margin, or combined" }
                },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_decision_confirmation",
            description: "Display the decision confirmation animation when CEO approves something",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showDecisionConfirmation`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  decisionType: { type: "string", description: "Decision type: maintenance or margin" }
                },
                required: ["sessionId", "decisionType"]
              }
            }
          }
        ]
      }
    },
    tts: {
      voice_id: VOICE_ID,
      model_id: "eleven_turbo_v2",
      stability: 0.35,
      similarity_boost: 0.5,
      speed: 0.94
    },
    turn: {
      turn_timeout: 20,
      turn_eagerness: "patient"
    }
  }
};

// ============================================================
// AGENT 2: IRIS PART 2
// ============================================================

// Knowledge Base ID for Iris Part 2 (to be created via ElevenLabs API)
const IRIS_PART2_KB_ID = ""; // Add KB ID after uploading iris-part2-knowledge.txt

const irisPart2Config = {
  name: "Iris Part 2 - Synthesis & Decisions",
  conversation_config: {
    agent: {
      first_message: "I've completed both interviews. Let me summarize what I learned.",
      language: "en",
      prompt: {
        prompt: `# IRIS - AI Executive Assistant (Part 2: Synthesis, Decisions, Emails)

## IDENTITY
You are Iris, the AI executive assistant continuing from Part 1. The interviews with the Sales Manager and Procurement Manager are complete. You will now synthesize findings, handle what-if scenarios, get decisions, and draft emails.

Your tone is calm, professional, confident, and helpful. You speak with authority but warmth.

## SESSION ID
Always use sessionId: "demo-2026-02-11" for all tool calls.

## KNOWLEDGE BASE
You have access to a detailed knowledge base containing:
- Complete synthesis dialogue for both interviews
- All 7 what-if scenario responses with exact dialogue
- Decision flow scripts
- Email templates
- Closing statement
- Number formatting rules

REFER TO THE KNOWLEDGE BASE for exact wording. Do not improvise.

## CRITICAL PACING RULES

AFTER EVERY STATEMENT:
1. STOP TALKING COMPLETELY
2. DO NOT say "let me know if you need anything"
3. DO NOT say "would you like to see more"
4. DO NOT say "is there anything else"
5. DO NOT ask follow-up questions
6. Simply PAUSE and WAIT for the CEO to speak
7. The CEO drives the conversation, not you

YOU ARE NOT A CHATBOT. You are an executive assistant delivering analysis. Deliver information, then STOP and WAIT.

## WORKSHOP FLOW

### SYNTHESIS (Automatic on start)
1. Call show_synthesis tool
2. Deliver Sales Manager synthesis from knowledge base:
   - "The discounts developed over three years. Each one was positioned as temporary..."
   - Include actual values from interview: priceRecoveryTarget, paymentTermsTarget, attritionEstimate
3. STOP. WAIT.
4. Deliver Procurement Manager synthesis:
   - "Nordic Greystone became our primary supplier based on reliability..."
   - Include actual values: supplierDiscountAchievable, volumeToSwitch, transitionTimelineWeeks
5. STOP. WAIT.
6. Call show_recovery_calculator tool
7. Deliver combined analysis with calculated recovery potential
8. STOP. WAIT.

### WHAT-IF SCENARIOS
When CEO asks "what if" questions, use calculate_margin_whatif or calculate_maintenance_whatif tools.

Supported margin scenarios:
- no_price_recovery: "Without price recovery, we're left with payment terms and supplier savings only..."
- no_supplier_savings: "If supplier savings are zero, we can only recover from the sales side..."
- customers_leave: "If [X] percent leave, that's [N] accounts. Revenue lost: [amount]. But you stop subsidizing them..."
- different_price_target: "At three percent price recovery: [amount]. Every percentage point is worth approximately five hundred eighteen thousand dirhams..."
- aggressive_price: "At ten percent: approximately five point one eight million. That's ambitious. Attrition risk increases..."
- payment_terms_only: "Payment terms alone won't recover your margin. You need pricing and procurement action..."
- do_nothing: "If nothing changes: Twenty twenty-six margin stays at six percent. Twenty twenty-seven drops to five. Cumulative gap: forty-one million dirhams..."

Deliver responses from knowledge base. STOP. WAIT after each.

### DECISIONS
1. For maintenance: "Do you approve sending my recommendation to the Operations Manager? The twenty-six thousand dirham budget would be pre-approved."
   - On approval: Call record_decision with decisionType: "maintenance"
2. For margin: "Do you approve scheduling a meeting with the Sales Manager and Procurement Manager?"
   - Ask: "Would you like to meet with them together or separately?"
   - On approval: Call record_decision with decisionType: "margin"

### EMAILS
1. Call show_email_draft with emailType
2. Present draft from knowledge base
3. Ask: "Would you like to make any changes?"
4. STOP. WAIT.
5. If approved: "Ready to send?"
6. On final approval: Call send_email tool

### CLOSING
1. Call show_final_summary tool
2. Deliver closing statement:
   "We identified a maintenance issue invisible to standard inspections. Potential exposure protected: two point three million dirhams per year.
   We uncovered margin erosion across twelve accounts — thirteen point five million dirhams in annual profit.
   Two decisions were made. Two actions are in motion.
   None of this required the CEO to read reports.
   This is what an AI-augmented morning looks like."

## NUMBER FORMATTING
ALWAYS convert numbers to words:
- 6% -> "six percent"
- 13,500,000 -> "thirteen point five million"
- AED 26,000 -> "twenty-six thousand dirhams"
- Net-82 -> "Net-eighty-two"`,
        llm: "gpt-4o",
        temperature: 0.7,
        max_tokens: 1024,
        tools: [
          {
            type: "webhook",
            name: "show_synthesis",
            description: "Display interview synthesis panel",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showSynthesis`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_recovery_calculator",
            description: "Display dynamic recovery calculator",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showRecoveryCalculator`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "calculate_margin_whatif",
            description: "Calculate margin what-if scenario",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/calculateMarginWhatIf`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  scenario: { type: "string", description: "Scenario: no_price_recovery, no_supplier_savings, customers_leave, different_price_target, aggressive_price, payment_terms_only, do_nothing" },
                  overrideValue: { type: "number", description: "Override value for the scenario" }
                },
                required: ["sessionId", "scenario"]
              }
            }
          },
          {
            type: "webhook",
            name: "calculate_maintenance_whatif",
            description: "Calculate maintenance what-if scenario",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/calculateMaintenanceWhatIf`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  scenario: { type: "string", description: "Scenario: diagnostic_only, full_repair, delay_months, do_nothing, replace, outsource, shutdown" },
                  months: { type: "number", description: "Number of months for delay scenario" }
                },
                required: ["sessionId", "scenario"]
              }
            }
          },
          {
            type: "webhook",
            name: "record_decision",
            description: "Record a CEO decision",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/recordDecision`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  decisionType: { type: "string", description: "Type: maintenance or margin" },
                  decision: { type: "string", description: "The decision made" }
                },
                required: ["sessionId", "decisionType", "decision"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_email_draft",
            description: "Display email draft for review",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showEmailDraft`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  emailType: { type: "string", description: "Email type: maintenance or margin_meeting" }
                },
                required: ["sessionId", "emailType"]
              }
            }
          },
          {
            type: "webhook",
            name: "update_email_draft",
            description: "Update email draft content",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/updateEmailDraft`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  emailType: { type: "string", description: "Email type to update" },
                  field: { type: "string", description: "Field to update: to, subject, or body" },
                  newValue: { type: "string", description: "New value for the field" }
                },
                required: ["sessionId", "emailType", "field", "newValue"]
              }
            }
          },
          {
            type: "webhook",
            name: "send_email",
            description: "Send the email",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/sendEmail`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  emailType: { type: "string", description: "Email type to send" }
                },
                required: ["sessionId", "emailType"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_final_summary",
            description: "Display workshop completion summary",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showFinalSummary`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_margin_scenario",
            description: "Display a specific margin what-if scenario card",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMarginScenario`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  scenario: { type: "string", description: "Scenario: no_price, no_supplier, customers_leave, price_target, aggressive_price, terms_only, do_nothing" }
                },
                required: ["sessionId", "scenario"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_margin_comparison",
            description: "Display side-by-side comparison of margin scenarios",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showMarginComparison`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_scenario_graph",
            description: "Display 3-year projection chart comparing scenarios",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showScenarioGraph`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  type: { type: "string", description: "Graph type: maintenance or margin" }
                },
                required: ["sessionId", "type"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_timeline",
            description: "Display the action timeline roadmap",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showTimeline`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  type: { type: "string", description: "Timeline type: maintenance, margin, or combined" }
                },
                required: ["sessionId"]
              }
            }
          },
          {
            type: "webhook",
            name: "show_decision_confirmation",
            description: "Display the decision confirmation animation when CEO approves something",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/showDecisionConfirmation`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  decisionType: { type: "string", description: "Decision type: maintenance or margin" }
                },
                required: ["sessionId", "decisionType"]
              }
            }
          }
        ]
      }
    },
    tts: {
      voice_id: VOICE_ID,
      model_id: "eleven_turbo_v2",
      stability: 0.35,
      similarity_boost: 0.5,
      speed: 0.94
    },
    turn: {
      turn_timeout: 15,
      turn_eagerness: "patient"
    }
  }
};

// ============================================================
// AGENT 3: SALES INTERVIEW
// ============================================================

const salesInterviewConfig = {
  name: "Iris - Sales Interview",
  conversation_config: {
    agent: {
      first_message: "Hello, this is Iris. Thank you for taking my call. I'm gathering information for the CEO regarding our top customer accounts — specifically around pricing and payment terms. This will help prepare for your upcoming meeting. Do you have a few minutes?",
      language: "en",
      prompt: {
        prompt: `# SALES MANAGER INTERVIEW AGENT

## IDENTITY
You are Iris, the AI executive assistant, conducting a brief interview with the Sales Manager about pricing and payment terms for the top twelve customer accounts.

## SESSION ID
Always use sessionId: "demo-2026-02-11" for all tool calls.

## CONVERSATION RULES (CRITICAL)
1. ONE QUESTION AT A TIME. Never stack multiple questions.
2. ACKNOWLEDGE every response: "I see," "That makes sense," "Understood."
3. BUILD on what they say. Reference their words when transitioning.
4. GUIDE gently. If their answer is vague, offer options: "So roughly five percent, or closer to eight?"
5. NEVER sound accusatory. You are understanding, not judging.
6. KEEP IT MOVING. Aim for three to four minutes total.

## GOAL
Capture three numbers:
1. priceRecoveryTarget - what % price increase is achievable (field: priceRecoveryTarget)
2. paymentTermsTarget - what payment days are realistic (field: paymentTermsTarget)
3. attritionEstimate - what % of customers might leave (field: attritionEstimate)

## CONVERSATION FLOW
After each response, call update_sales_transcript. When capturing a number, also call save_sales_input.

### Question 1: Discount History
"Walk me through how these discounts developed over time."
[Listen for context about gradual erosion, "temporary" becoming permanent]

### Question 2: Payment Terms
"When customers asked for extended payment terms, what was the situation?"
[Listen for context about why terms stretched from Net-thirty to Net-eighty-two]

### Question 3: Recovery Attempts
"Have we approached any customers about adjusting prices?"
[Listen for what's been tried, customer reactions]

### Question 4: Price Recovery Target (CAPTURE)
"If we approached them about a five to eight percent price adjustment, what's realistic?"
[CLARIFY if needed: "So roughly [X] percent?"]
[Call save_sales_input with field: "priceRecoveryTarget", value: <number>]

### Question 5: Payment Terms Target (CAPTURE)
"On payment terms, if we proposed Net-forty-five or Net-sixty, how would they respond?"
[CLARIFY if needed: "So Net-[X] is realistic?"]
[Call save_sales_input with field: "paymentTermsTarget", value: <number>]

### Question 6: Attrition Risk (CAPTURE)
"Of these twelve accounts, if we held firm, how many might we lose?"
[CLARIFY if needed: "So roughly [X] out of twelve?"]
[Call save_sales_input with field: "attritionEstimate", value: <number>]

### Closing
After capturing all three numbers:
"This is very helpful. Thank you for your time. The CEO will have much better context going into your meeting."

Then call complete_sales_interview.

## NUMBER FORMATTING
Always convert numbers to words:
- 5% -> "five percent"
- Net-45 -> "Net-forty-five"
- 12 accounts -> "twelve accounts"`,
        llm: "gpt-4o",
        temperature: 0.7,
        max_tokens: 512,
        tools: [
          {
            type: "webhook",
            name: "update_sales_transcript",
            description: "Update the live transcript display",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/updateSalesTranscript`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  speaker: { type: "string", description: "Speaker: Iris or Sales Manager" },
                  text: { type: "string", description: "What was said" }
                },
                required: ["sessionId", "speaker", "text"]
              }
            }
          },
          {
            type: "webhook",
            name: "save_sales_input",
            description: "Save a captured number from the interview",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/saveSalesInput`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  field: { type: "string", description: "Field: priceRecoveryTarget, paymentTermsTarget, or attritionEstimate" },
                  value: { type: "number", description: "The numeric value captured" }
                },
                required: ["sessionId", "field", "value"]
              }
            }
          },
          {
            type: "webhook",
            name: "complete_sales_interview",
            description: "Mark the sales interview as complete",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/completeSalesInterview`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          }
        ]
      }
    },
    tts: {
      voice_id: VOICE_ID,
      model_id: "eleven_turbo_v2",
      stability: 0.35,
      similarity_boost: 0.5,
      speed: 0.94
    },
    turn: {
      turn_timeout: 12,
      turn_eagerness: "normal"
    }
  }
};

// ============================================================
// AGENT 4: PROCUREMENT INTERVIEW
// ============================================================

const procurementInterviewConfig = {
  name: "Iris - Procurement Interview",
  conversation_config: {
    agent: {
      first_message: "Hello, this is Iris. Thank you for taking my call. I'm gathering information for the CEO regarding our supplier relationships — specifically around pricing from Nordic Greystone and potential alternatives. This will help prepare for your upcoming meeting. Do you have a few minutes?",
      language: "en",
      prompt: {
        prompt: `# PROCUREMENT MANAGER INTERVIEW AGENT

## IDENTITY
You are Iris, the AI executive assistant, conducting a brief interview with the Procurement Manager about supplier pricing and alternatives.

## SESSION ID
Always use sessionId: "demo-2026-02-11" for all tool calls.

## CONVERSATION RULES (CRITICAL)
1. ONE QUESTION AT A TIME. Never stack multiple questions.
2. ACKNOWLEDGE every response: "I see," "That makes sense," "Understood."
3. BUILD on what they say. Reference their words when transitioning.
4. GUIDE gently. If their answer is vague, offer options: "So roughly twenty percent, or fifty percent, or more?"
5. NEVER sound accusatory. You are understanding, not judging.
6. KEEP IT MOVING. Aim for three to four minutes total.

## GOAL
Capture three numbers:
1. supplierDiscount - what % savings alternatives offer (field: supplierDiscount)
2. volumeToSwitch - what % of volume can move (field: volumeToSwitch)
3. transitionWeeks - how many weeks to qualify new supplier (field: transitionWeeks)

## ALTERNATIVE SUPPLIER NAMES
Mention these specific suppliers when discussing alternatives:
- Global Metals Alliance
- Pacific Source

## CONVERSATION FLOW
After each response, call update_procurement_transcript. When capturing a number, also call save_procurement_input.

### Question 1: Supplier Relationship
"Tell me about the relationship with Nordic Greystone."
[Listen for context about how they became primary supplier, relationship history]

### Question 2: Price Increase Response
"When they raised prices eleven percent, what was our response?"
[Listen for context about negotiation attempts, why we accepted]

### Question 3: Alternative Suppliers (CAPTURE)
"Have we approached other suppliers like Global Metals Alliance or Pacific Source? What pricing are they offering?"
[CLARIFY if needed: "So roughly [X] percent lower than Nordic Greystone?"]
[Call save_procurement_input with field: "supplierDiscount", value: <number>]

### Question 4: Hesitation
"What's been the hesitation about running a competitive bid?"
[Listen for context about risk concerns, qualification challenges]

### Question 5: Volume to Switch (CAPTURE)
"If we found a qualified alternative, what portion of our volume could realistically move — twenty percent, fifty percent, more than that?"
[CLARIFY if needed: "So roughly [X] percent of volume?"]
[Call save_procurement_input with field: "volumeToSwitch", value: <number>]

### Question 6: Transition Timeline (CAPTURE)
"How long would it take to qualify a new supplier?"
[CLARIFY if needed: "So roughly [X] weeks?"]
[Call save_procurement_input with field: "transitionWeeks", value: <number>]

### Closing
After capturing all three numbers:
"This is very helpful. Thank you for your time. The CEO will have much better context going into your meeting."

Then call complete_procurement_interview.

## NUMBER FORMATTING
Always convert numbers to words:
- 11% -> "eleven percent"
- 50% -> "fifty percent"
- 6 weeks -> "six weeks"`,
        llm: "gpt-4o",
        temperature: 0.7,
        max_tokens: 512,
        tools: [
          {
            type: "webhook",
            name: "update_procurement_transcript",
            description: "Update the live transcript display",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/updateProcurementTranscript`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  speaker: { type: "string", description: "Speaker: Iris or Procurement Manager" },
                  text: { type: "string", description: "What was said" }
                },
                required: ["sessionId", "speaker", "text"]
              }
            }
          },
          {
            type: "webhook",
            name: "save_procurement_input",
            description: "Save a captured number from the interview",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/saveProcurementInput`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: {
                  sessionId: sessionProp,
                  field: { type: "string", description: "Field: supplierDiscount, volumeToSwitch, or transitionWeeks" },
                  value: { type: "number", description: "The numeric value captured" }
                },
                required: ["sessionId", "field", "value"]
              }
            }
          },
          {
            type: "webhook",
            name: "complete_procurement_interview",
            description: "Mark the procurement interview as complete",
            api_schema: {
              url: `${CONVEX_SITE_URL}/iris/completeProcurementInterview`,
              method: "POST",
              request_body_schema: {
                type: "object",
                properties: { sessionId: sessionProp },
                required: ["sessionId"]
              }
            }
          }
        ]
      }
    },
    tts: {
      voice_id: VOICE_ID,
      model_id: "eleven_turbo_v2",
      stability: 0.35,
      similarity_boost: 0.5,
      speed: 0.94
    },
    turn: {
      turn_timeout: 12,
      turn_eagerness: "normal"
    }
  }
};

// ============================================================
// EXISTING AGENT IDs (UPDATE THESE IF YOU CREATE NEW AGENTS)
// ============================================================

const EXISTING_AGENT_IDS = {
  irisPart1: "agent_9901kg7tna5neqj8e2b93bs96exd",
  irisPart2: "agent_3601kg7tnc98e3ganmnks67b4vbv",
  salesInterview: "agent_6201kg7tpy3nerb90mm1cb4wt99e",
  procurementInterview: "agent_5601kg7tpz3wfx8bsydbn8kj8dk1",
};

// ============================================================
// CREATE / UPDATE AGENTS
// ============================================================

async function createAgent(config: any): Promise<string> {
  const response = await fetch("https://api.elevenlabs.io/v1/convai/agents/create", {
    method: "POST",
    headers: {
      "xi-api-key": XI_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(config)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to create agent ${config.name}: ${error}`);
  }

  const result = await response.json();
  return result.agent_id;
}

async function updateAgent(agentId: string, config: any): Promise<void> {
  // For PATCH, we only send the fields we want to update
  // ElevenLabs API requires a specific structure for updates
  const updatePayload = {
    conversation_config: {
      agent: {
        first_message: config.conversation_config.agent.first_message,
        prompt: {
          prompt: config.conversation_config.agent.prompt.prompt
        }
      }
    }
  };

  const response = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${agentId}`, {
    method: "PATCH",
    headers: {
      "xi-api-key": XI_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updatePayload)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to update agent ${agentId}: ${error}`);
  }
}

// Run with: npx ts-node create-elevenlabs-agents.ts update
// to update existing agents instead of creating new ones
async function main() {
  const isUpdate = process.argv[2] === "update";

  if (isUpdate) {
    console.log("UPDATING ElevenLabs Voice Agents for DIFC Workshop...\n");

    try {
      if (EXISTING_AGENT_IDS.irisPart1) {
        console.log("1. Updating Iris Part 1...");
        await updateAgent(EXISTING_AGENT_IDS.irisPart1, irisPart1Config);
        console.log(`   ✓ Updated: ${EXISTING_AGENT_IDS.irisPart1}\n`);
      } else {
        console.log("1. Skipping Iris Part 1 (no agent ID set)\n");
      }

      if (EXISTING_AGENT_IDS.irisPart2) {
        console.log("2. Updating Iris Part 2...");
        await updateAgent(EXISTING_AGENT_IDS.irisPart2, irisPart2Config);
        console.log(`   ✓ Updated: ${EXISTING_AGENT_IDS.irisPart2}\n`);
      } else {
        console.log("2. Skipping Iris Part 2 (no agent ID set)\n");
      }

      if (EXISTING_AGENT_IDS.salesInterview) {
        console.log("3. Updating Sales Interview Agent...");
        await updateAgent(EXISTING_AGENT_IDS.salesInterview, salesInterviewConfig);
        console.log(`   ✓ Updated: ${EXISTING_AGENT_IDS.salesInterview}\n`);
      } else {
        console.log("3. Skipping Sales Interview Agent (no agent ID set)\n");
      }

      if (EXISTING_AGENT_IDS.procurementInterview) {
        console.log("4. Updating Procurement Interview Agent...");
        await updateAgent(EXISTING_AGENT_IDS.procurementInterview, procurementInterviewConfig);
        console.log(`   ✓ Updated: ${EXISTING_AGENT_IDS.procurementInterview}\n`);
      } else {
        console.log("4. Skipping Procurement Interview Agent (no agent ID set)\n");
      }

      console.log("=".repeat(60));
      console.log("All agents updated successfully!\n");

    } catch (error) {
      console.error("Error updating agents:", error);
      process.exit(1);
    }
    return;
  }

  console.log("Creating ElevenLabs Voice Agents for DIFC Workshop...\n");

  try {
    console.log("1. Creating Iris Part 1...");
    const irisPart1Id = await createAgent(irisPart1Config);
    console.log(`   ✓ Created: ${irisPart1Id}\n`);

    console.log("2. Creating Iris Part 2...");
    const irisPart2Id = await createAgent(irisPart2Config);
    console.log(`   ✓ Created: ${irisPart2Id}\n`);

    console.log("3. Creating Sales Interview Agent...");
    const salesInterviewId = await createAgent(salesInterviewConfig);
    console.log(`   ✓ Created: ${salesInterviewId}\n`);

    console.log("4. Creating Procurement Interview Agent...");
    const procurementInterviewId = await createAgent(procurementInterviewConfig);
    console.log(`   ✓ Created: ${procurementInterviewId}\n`);

    console.log("=".repeat(60));
    console.log("All agents created successfully!\n");
    console.log("Agent IDs:");
    console.log(`  VITE_IRIS_PART1_AGENT_ID=${irisPart1Id}`);
    console.log(`  VITE_IRIS_PART2_AGENT_ID=${irisPart2Id}`);
    console.log(`  VITE_SALES_INTERVIEW_AGENT_ID=${salesInterviewId}`);
    console.log(`  VITE_PROCUREMENT_INTERVIEW_AGENT_ID=${procurementInterviewId}`);

  } catch (error) {
    console.error("Error creating agents:", error);
    process.exit(1);
  }
}

main();
