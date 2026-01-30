import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const DEFAULT_SESSION_ID = "demo-2026-02-11";

export function useWorkshop(sessionId: string = DEFAULT_SESSION_ID) {
  const fullState = useQuery(api.workshop.getFullState, { sessionId });

  return {
    session: fullState?.session ?? null,
    maintenance: fullState?.maintenance ?? null,
    margin: fullState?.margin ?? null,
    interviewInputs: fullState?.interviewInputs ?? null,
    calculatedOutputs: fullState?.calculatedOutputs ?? null,
    emails: fullState?.emails ?? [],
    isLoading: fullState === undefined,
  };
}

export function useSession(sessionId: string = DEFAULT_SESSION_ID) {
  return useQuery(api.workshop.getSession, { sessionId });
}

export function useCalculationSummary(sessionId: string = DEFAULT_SESSION_ID) {
  return useQuery(api.calculations.getSummary, { sessionId });
}

export function useInterviewStatus(sessionId: string = DEFAULT_SESSION_ID) {
  return useQuery(api.interviews.getInterviewStatus, { sessionId });
}
