import { useNavigate } from "react-router-dom";
import { useQueue } from "@/context/QueueContext";
import { ModeButton } from "@/components/ModeButton";
import { Clock, Zap, ShoppingBag, Sun, Feather, Plus } from "lucide-react";

const modes = [
  { id: "10-minutes", label: "I have 10 minutes", icon: Clock },
  { id: "bored", label: "I'm bored", icon: Zap },
  { id: "spend", label: "I want to spend money", icon: ShoppingBag },
  { id: "weekend", label: "Weekend energy", icon: Sun },
  { id: "low-effort", label: "Low effort please", icon: Feather },
];

export default function ModesPage() {
  const navigate = useNavigate();
  const { setSelectedMode, startDecisionFlow } = useQueue();

  const handleModeSelect = (modeId: string) => {
    setSelectedMode(modeId);
    startDecisionFlow(modeId);
    navigate("/decision");
  };

  return (
    <div className="min-h-screen bg-screen-sage pb-32">
      <div className="px-6 pt-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display text-display-md text-ink mb-3">
            What kind of moment is this?
          </h1>
          <p className="text-ink-muted font-body">
            Pick what feels right.
          </p>
        </div>

        {/* Mode Buttons */}
        <div className="space-y-3">
          {modes.map((mode, index) => (
            <div 
              key={mode.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ModeButton
                label={mode.label}
                icon={mode.icon}
                onClick={() => handleModeSelect(mode.id)}
              />
            </div>
          ))}
        </div>

        {/* Custom mode hint */}
        <div className="mt-8 text-center">
          <button className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink-muted transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add your own</span>
          </button>
        </div>

        {/* Gentle note */}
        <div className="mt-12 text-center">
          <p className="font-handwritten text-lg text-ink-soft opacity-60">
            there's no wrong answer
          </p>
        </div>
      </div>
    </div>
  );
}
