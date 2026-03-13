import { useNavigate } from "react-router-dom";
import { useQueue } from "@/context/QueueContext";
import { QueueItemCard } from "@/components/QueueItem";
import { ActionButton } from "@/components/ActionButton";
import { EmptyState } from "@/components/EmptyState";
import { Sparkles } from "lucide-react";

export default function QueueHome() {
  const navigate = useNavigate();
  const { queue, startDecisionFlow } = useQueue();

  const handleDecide = () => {
    startDecisionFlow();
    navigate("/decision");
  };

  return (
    <div className="min-h-screen bg-screen-cream pb-32">
      <div className="px-6 pt-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-display-lg text-ink mb-2">
            Queue
          </h1>
          <p className="font-handwritten text-xl text-ink-muted">
            save now, decide later
          </p>
        </div>

        {queue.length === 0 ? (
          <EmptyState
            title="Nothing waiting"
            subtitle="That's okay. Your queue is empty."
            handwrittenNote="a fresh start"
          />
        ) : (
          <>
            {/* Queue Stack */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-ink-muted font-body">
                  {queue.length} thing{queue.length !== 1 ? "s" : ""} saved
                </p>
              </div>
              
              <div className="relative">
                {queue.slice(0, 5).map((item, index) => (
                  <QueueItemCard 
                    key={item.id} 
                    item={item} 
                    index={index}
                    variant="stack"
                  />
                ))}
                
                {queue.length > 5 && (
                  <div className="text-center mt-4">
                    <p className="text-sm text-ink-soft">
                      +{queue.length - 5} more waiting
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Primary CTA */}
            <div className="space-y-4">
              <ActionButton
                label="Help me decide"
                variant="primary"
                icon={Sparkles}
                onClick={handleDecide}
              />
              
              <p className="text-center text-sm text-ink-soft font-body">
                Just one thing is enough.
              </p>
            </div>
          </>
        )}

        {/* Comforting message */}
        <div className="mt-12 text-center">
          <p className="font-handwritten text-lg text-ink-soft opacity-60 rotate-scrap-2 inline-block">
            you don't have to do everything
          </p>
        </div>
      </div>
    </div>
  );
}
