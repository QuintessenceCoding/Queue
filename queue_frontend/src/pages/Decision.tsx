import { useNavigate } from "react-router-dom";
import { useQueue } from "@/context/QueueContext";
import { DecisionCard } from "@/components/DecisionCard";
import { ActionButton } from "@/components/ActionButton";
import { EmptyState } from "@/components/EmptyState";
import { Check, Clock, X, ArrowLeft } from "lucide-react";

export default function DecisionPage() {
  const navigate = useNavigate();
  const { currentDecision, makeDecision, queue, startDecisionFlow } = useQueue();

  const handleAction = (action: "done" | "skipped" | "let-go") => {
    makeDecision(action);
    
    // If queue is now empty or user completed something, might want to go back
    if (action === "done") {
      // Small celebration moment - stay on page briefly
      setTimeout(() => {
        if (queue.length <= 1) {
          navigate("/");
        }
      }, 500);
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  // If no decision in progress, start one or show empty state
  if (!currentDecision) {
    if (queue.length === 0) {
      return (
        <div className="min-h-screen bg-screen-butter flex flex-col">
          <div className="px-6 pt-8">
            <button 
              onClick={handleBack}
              className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-body">Back</span>
            </button>
          </div>
          
          <div className="flex-1 flex items-center justify-center px-6">
            <EmptyState
              title="You're all caught up"
              subtitle="Nothing left to decide. That's pretty great."
              handwrittenNote="nice work"
            />
          </div>
        </div>
      );
    }
    
    // Start decision flow
    startDecisionFlow();
    return null;
  }

  return (
    <div className="min-h-screen bg-screen-butter flex flex-col">
      {/* Back button */}
      <div className="px-6 pt-8">
        <button 
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-body">Back to queue</span>
        </button>
      </div>

      {/* Decision Card */}
      <div className="flex-1 flex flex-col justify-center px-6 py-8">
        <DecisionCard item={currentDecision} />
      </div>

      {/* Actions */}
      <div className="px-6 pb-12 space-y-3">
        <ActionButton
          label="Do it now"
          variant="do"
          icon={Check}
          onClick={() => handleAction("done")}
        />
        
        <ActionButton
          label="Not right now"
          variant="skip"
          icon={Clock}
          onClick={() => handleAction("skipped")}
        />
        
        <ActionButton
          label="Let it go"
          variant="let-go"
          icon={X}
          onClick={() => handleAction("let-go")}
        />
      </div>
    </div>
  );
}
