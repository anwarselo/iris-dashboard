import { Card } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface DecisionConfirmationCardProps {
  decisionType: "maintenance" | "margin" | "email";
  decision: string;
  details?: {
    amount?: number;
    action?: string;
    recipients?: string[];
    nextSteps?: string[];
  };
  status?: "confirming" | "confirmed" | "processing";
}

export function DecisionConfirmationCard({
  decisionType,
  decision,
  details,
  status = "confirmed",
}: DecisionConfirmationCardProps) {
  const getIcon = () => {
    switch (decisionType) {
      case "maintenance":
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        );
      case "margin":
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        );
      case "email":
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        );
    }
  };

  const getTitle = () => {
    switch (decisionType) {
      case "maintenance":
        return "Maintenance Decision";
      case "margin":
        return "Margin Recovery Decision";
      case "email":
        return "Email Authorization";
    }
  };

  return (
    <div className="space-y-6">
      {/* Confirmation Animation Card */}
      <Card
        glow="green"
        className={`relative overflow-hidden ${status === "confirming" ? "animate-pulse" : ""}`}
      >
        {/* Success animation background */}
        {status === "confirmed" && (
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-500/10" />
        )}

        <div className="relative flex items-center gap-6">
          {/* Animated Checkmark */}
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${
              status === "confirmed"
                ? "bg-green-500/20 scale-100"
                : status === "processing"
                  ? "bg-blue-500/20 animate-spin"
                  : "bg-slate-700 scale-90"
            }`}
          >
            {status === "confirmed" ? (
              <svg
                className="w-10 h-10 text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : status === "processing" ? (
              <svg
                className="w-10 h-10 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            ) : (
              <span className="text-slate-400 text-2xl">?</span>
            )}
          </div>

          {/* Decision Text */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-green-400">{getIcon()}</span>
              <h2 className="text-2xl font-bold text-white">{getTitle()}</h2>
            </div>
            <p className="text-xl text-white">{decision}</p>
            {details?.amount && (
              <p className="text-lg text-green-400 font-semibold mt-1">
                {formatCurrency(details.amount)}
              </p>
            )}
          </div>

          {/* Status Badge */}
          <div className="text-right">
            {status === "confirmed" && (
              <span className="px-4 py-2 bg-green-500/20 text-green-400 font-semibold rounded-full">
                CONFIRMED
              </span>
            )}
            {status === "processing" && (
              <span className="px-4 py-2 bg-blue-500/20 text-blue-400 font-semibold rounded-full animate-pulse">
                PROCESSING...
              </span>
            )}
            {status === "confirming" && (
              <span className="px-4 py-2 bg-amber-500/20 text-amber-400 font-semibold rounded-full">
                CONFIRMING...
              </span>
            )}
          </div>
        </div>
      </Card>

      {/* Action Details */}
      {details?.action && (
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </div>
            <div>
              <span className="text-sm text-slate-400">Next Action</span>
              <p className="text-white font-medium">{details.action}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Recipients */}
      {details?.recipients && details.recipients.length > 0 && (
        <Card>
          <h3 className="text-sm font-medium text-slate-400 mb-3">Recipients</h3>
          <div className="space-y-2">
            {details.recipients.map((recipient, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-2 bg-slate-800/50 rounded-lg"
              >
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <span className="text-white">{recipient}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Next Steps */}
      {details?.nextSteps && details.nextSteps.length > 0 && (
        <Card>
          <h3 className="text-sm font-medium text-slate-400 mb-3">What Happens Next</h3>
          <div className="space-y-3">
            {details.nextSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-green-400 text-xs font-bold">{index + 1}</span>
                </div>
                <span className="text-slate-300">{step}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
