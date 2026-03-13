import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ActionButtonProps {
  label: string;
  onClick: () => void;
  variant: "do" | "skip" | "let-go" | "primary" | "secondary";
  icon?: LucideIcon;
  className?: string;
}

const variantStyles = {
  do: "bg-action-do text-cream hover:brightness-105",
  skip: "bg-action-skip text-cream hover:brightness-105",
  "let-go": "bg-transparent text-ink-soft border-brutalist-soft hover:bg-blush/30",
  primary: "bg-ink text-cream hover:bg-ink/90",
  secondary: "bg-transparent text-ink border-brutalist hover:bg-butter/50",
};

export function ActionButton({ 
  label, 
  onClick, 
  variant, 
  icon: Icon,
  className 
}: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-brutalist py-4 px-6 font-display text-base font-medium transition-all press-effect",
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-center justify-center gap-2">
        {Icon && <Icon className="w-5 h-5" />}
        <span>{label}</span>
      </div>
    </button>
  );
}
