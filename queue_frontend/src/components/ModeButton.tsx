import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ModeButtonProps {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export function ModeButton({ 
  label, 
  icon: Icon, 
  onClick, 
  variant = "primary",
  className 
}: ModeButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-brutalist border-brutalist p-5 text-left transition-all press-effect",
        "hover:translate-x-1 hover:-translate-y-1",
        variant === "primary" 
          ? "bg-card hover:bg-butter" 
          : "bg-sage/50 hover:bg-sage",
        className
      )}
    >
      <div className="flex items-center gap-4">
        {Icon && (
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blush flex items-center justify-center">
            <Icon className="w-5 h-5 text-ink" />
          </div>
        )}
        <span className="font-display text-lg font-medium text-ink">
          {label}
        </span>
      </div>
    </button>
  );
}
