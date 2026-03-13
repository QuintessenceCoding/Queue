import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  handwrittenNote?: string;
  className?: string;
}

export function EmptyState({ 
  title, 
  subtitle, 
  handwrittenNote,
  className 
}: EmptyStateProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center text-center py-16 px-8",
      className
    )}>
      {/* Simple doodle representation */}
      <div className="w-24 h-24 mb-6 rounded-full bg-butter/50 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-butter border-2 border-dashed border-ink-soft" />
      </div>
      
      <h3 className="font-display text-xl font-medium text-ink mb-2">
        {title}
      </h3>
      
      {subtitle && (
        <p className="text-ink-muted text-sm max-w-[240px]">
          {subtitle}
        </p>
      )}
      
      {handwrittenNote && (
        <p className="font-handwritten text-xl text-ink-soft mt-6 rotate-scrap-2">
          {handwrittenNote}
        </p>
      )}
    </div>
  );
}
