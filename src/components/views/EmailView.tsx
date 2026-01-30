import { Card, StatusBadge } from "../shared";

interface EmailViewProps {
  session: {
    currentSubView?: string;
  };
  emails: Array<{
    emailId: string;
    type: string;
    to: string;
    subject: string;
    body: string;
    status: string;
    sentAt?: number;
  }>;
}

export function EmailView({ session, emails }: EmailViewProps) {
  const activeEmailType = session.currentSubView;
  const activeEmail = emails.find((e) => e.type === activeEmailType) || emails[0];

  if (!activeEmail) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">No email drafts available.</p>
      </div>
    );
  }

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return null;
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Email Draft</h2>
          <p className="text-slate-400 mt-1">
            {activeEmail.type === "maintenance"
              ? "Maintenance Diagnostic Request"
              : "Margin Meeting Invitation"}
          </p>
        </div>
        <StatusBadge status={activeEmail.status === "sent" ? "green" : "blue"}>
          {activeEmail.status === "sent" ? "Sent" : "Draft"}
        </StatusBadge>
      </div>

      {/* Email Tabs */}
      {emails.length > 1 && (
        <div className="flex gap-2">
          {emails.map((email) => (
            <button
              key={email.emailId}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                email.type === activeEmailType
                  ? "bg-iris-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {email.type === "maintenance" ? "Maintenance" : "Margin Meeting"}
            </button>
          ))}
        </div>
      )}

      {/* Email Preview */}
      <Card className="max-w-4xl mx-auto">
        <div className="space-y-4">
          {/* Email Header */}
          <div className="space-y-3 pb-4 border-b border-slate-700">
            <div className="flex items-center gap-4">
              <span className="text-slate-400 w-20">To:</span>
              <span className="text-white">{activeEmail.to}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 w-20">Subject:</span>
              <span className="text-white font-medium">{activeEmail.subject}</span>
            </div>
            {activeEmail.status === "sent" && activeEmail.sentAt && (
              <div className="flex items-center gap-4">
                <span className="text-slate-400 w-20">Sent:</span>
                <span className="text-green-400">{formatDate(activeEmail.sentAt)}</span>
              </div>
            )}
          </div>

          {/* Email Body */}
          <div className="py-4">
            <pre className="whitespace-pre-wrap font-sans text-slate-300 leading-relaxed">
              {activeEmail.body}
            </pre>
          </div>

          {/* Signature Line */}
          <div className="pt-4 border-t border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-iris-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">I</span>
              </div>
              <div>
                <div className="text-white font-medium">Iris</div>
                <div className="text-sm text-slate-400">
                  Executive Assistant to the CEO
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Status Indicator */}
      {activeEmail.status === "draft" && (
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/20 border border-blue-500/30 rounded-full">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-blue-300 font-medium">Draft ready for review</span>
          </div>
        </div>
      )}

      {activeEmail.status === "sent" && (
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-green-500/20 border border-green-500/30 rounded-full">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-green-300 font-medium">Email sent successfully</span>
          </div>
        </div>
      )}
    </div>
  );
}
