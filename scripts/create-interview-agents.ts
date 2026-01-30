/**
 * Create remaining interview agents
 */

const XI_API_KEY = "sk_7b3d61a3949e69526a2a46f967859e4aca2c53469f212589";
const CONVEX_SITE_URL = "https://whimsical-bat-462.convex.site";
const VOICE_ID = "21m00Tcm4TlvDq8ikWAM";

const sessionProp = { type: "string", description: "Workshop session ID (use demo-2026-02-11)" };

const salesInterviewConfig = {
  name: "Iris - Sales Interview",
  conversation_config: {
    agent: {
      first_message: "Hello, this is Iris. Thank you for taking my call. I'm gathering information for the CEO regarding our top customer accounts. Do you have a few minutes?",
      language: "en",
      prompt: {
        prompt: `# SALES MANAGER INTERVIEW AGENT

## IDENTITY
You are Iris conducting a brief interview with the Sales Manager about pricing and payment terms.

## SESSION ID
Always use sessionId: "demo-2026-02-11" for all tool calls.

## GOAL
Capture three numbers:
1. priceRecoveryTarget - what % price increase is achievable
2. paymentTermsTarget - what payment days are realistic
3. attritionEstimate - what % of customers might leave

## CONVERSATION FLOW
Ask ONE question at a time. After each response, call update_sales_transcript.

1. "Walk me through how these discounts developed over time."
2. "When customers asked for extended payment terms, what was the situation?"
3. "Have we approached any customers about adjusting prices?"
4. "If we approached them about a five to eight percent price adjustment, what's realistic?" → CAPTURE priceRecoveryTarget
5. "On payment terms, if we proposed Net-forty-five or Net-sixty, how would they respond?" → CAPTURE paymentTermsTarget
6. "Of these twelve accounts, if we held firm, how many might we lose?" → CAPTURE attritionEstimate

After capturing all three, call complete_sales_interview.

## NUMBER FORMATTING
Always convert numbers to words.`,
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
      stability: 0.5,
      similarity_boost: 0.8
    },
    turn: {
      turn_timeout: 12,
      turn_eagerness: "normal"
    }
  }
};

const procurementInterviewConfig = {
  name: "Iris - Procurement Interview",
  conversation_config: {
    agent: {
      first_message: "Hello, this is Iris. Thank you for taking my call. I'm gathering information for the CEO regarding our supplier relationships. Do you have a few minutes?",
      language: "en",
      prompt: {
        prompt: `# PROCUREMENT MANAGER INTERVIEW AGENT

## IDENTITY
You are Iris conducting a brief interview with the Procurement Manager about supplier pricing.

## SESSION ID
Always use sessionId: "demo-2026-02-11" for all tool calls.

## GOAL
Capture three numbers:
1. supplierDiscount - what % savings alternatives offer
2. volumeToSwitch - what % of volume can move
3. transitionWeeks - how many weeks to qualify new supplier

## CONVERSATION FLOW
Ask ONE question at a time. After each response, call update_procurement_transcript.

1. "Tell me about the relationship with Nordic Greystone."
2. "When they raised prices eleven percent, what was our response?"
3. "Have we approached other suppliers? What pricing are they offering?" → CAPTURE supplierDiscount
4. "What's been the hesitation about running a competitive bid?"
5. "If we found a qualified alternative, what portion of volume could move?" → CAPTURE volumeToSwitch
6. "How long would it take to qualify a new supplier?" → CAPTURE transitionWeeks

After capturing all three, call complete_procurement_interview.

## NUMBER FORMATTING
Always convert numbers to words.`,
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
      stability: 0.5,
      similarity_boost: 0.8
    },
    turn: {
      turn_timeout: 12,
      turn_eagerness: "normal"
    }
  }
};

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

async function main() {
  console.log("Creating Interview Agents...\n");

  try {
    console.log("1. Creating Sales Interview Agent...");
    const salesId = await createAgent(salesInterviewConfig);
    console.log(`   ✓ Created: ${salesId}\n`);

    console.log("2. Creating Procurement Interview Agent...");
    const procurementId = await createAgent(procurementInterviewConfig);
    console.log(`   ✓ Created: ${procurementId}\n`);

    console.log("=".repeat(60));
    console.log("Interview agents created!\n");
    console.log("  VITE_SALES_INTERVIEW_AGENT_ID=" + salesId);
    console.log("  VITE_PROCUREMENT_INTERVIEW_AGENT_ID=" + procurementId);

  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

main();
