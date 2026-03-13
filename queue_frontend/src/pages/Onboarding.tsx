import { useNavigate } from "react-router-dom";
import { useQueue } from "@/context/QueueContext";
import { ActionButton } from "@/components/ActionButton";

export default function Onboarding() {
  const navigate = useNavigate();
  const { setIsFirstTime } = useQueue();

  const handleStart = () => {
    setIsFirstTime(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-screen-blush flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-32">
        {/* Hero */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-display text-display-xl text-ink mb-4">
            Queue
          </h1>
          <p className="font-handwritten text-2xl text-ink-muted">
            save now, decide later
          </p>
        </div>

        {/* Messages */}
        <div className="space-y-6 max-w-sm w-full">
          <div 
            className="border-brutalist bg-card rounded-brutalist p-5 rotate-scrap-1 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <p className="font-body text-ink text-center">
              For all the things you save but never go back to.
            </p>
          </div>

          <div 
            className="border-brutalist bg-butter rounded-brutalist p-5 rotate-scrap-2 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <p className="font-body text-ink text-center">
              One thing at a time. No pressure.
            </p>
          </div>

          <div 
            className="border-brutalist bg-sage rounded-brutalist p-5 rotate-scrap-3 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <p className="font-body text-ink-muted text-center italic">
              You don't owe your saves anything.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div 
          className="w-full max-w-sm mt-12 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <ActionButton
            label="Start Queueing"
            variant="primary"
            onClick={handleStart}
          />
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center">
        <p className="font-handwritten text-lg text-ink-soft opacity-50">
          a cozy corner of the internet
        </p>
      </div>
    </div>
  );
}
