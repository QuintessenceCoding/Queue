import { useQueue, type HistoryItem } from "@/context/QueueContext";
import { EmptyState } from "@/components/EmptyState";
import { Check, Clock, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

const actionConfig = {
  done: { icon: Check, label: "Done", color: "bg-action-do" },
  skipped: { icon: Clock, label: "Skipped", color: "bg-action-skip" },
  "let-go": { icon: X, label: "Let go", color: "bg-ink-soft" },
};

function HistoryItemCard({ item }: { item: HistoryItem }) {
  const config = actionConfig[item.action];
  const Icon = config.icon;
  const timeAgo = formatDistanceToNow(item.actionAt, { addSuffix: true });

  return (
    <div className="border-brutalist-soft bg-card rounded-brutalist p-4">
      <div className="flex items-start gap-3">
        <div className={cn(
          "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
          config.color
        )}>
          <Icon className="w-4 h-4 text-cream" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-sm font-medium text-ink truncate">
            {item.title}
          </h3>
          <p className="text-xs text-ink-soft mt-1">
            {config.label} {timeAgo}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HistoryPage() {
  const { history } = useQueue();

  const doneItems = history.filter((item) => item.action === "done");
  const skippedItems = history.filter((item) => item.action === "skipped");
  const letGoItems = history.filter((item) => item.action === "let-go");

  if (history.length === 0) {
    return (
      <div className="min-h-screen bg-screen-lavender pb-32">
        <div className="px-6 pt-12">
          <h1 className="font-display text-display-md text-ink mb-3">
            History
          </h1>
        </div>
        
        <EmptyState
          title="No history yet"
          subtitle="Start making decisions and they'll show up here."
          handwrittenNote="every journey starts somewhere"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-screen-lavender pb-32">
      <div className="px-6 pt-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-display-md text-ink mb-2">
            History
          </h1>
          <p className="text-ink-muted font-body text-sm">
            Things you've already faced.
          </p>
        </div>

        {/* Done Section */}
        {doneItems.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-sm font-medium text-ink-muted mb-3 flex items-center gap-2">
              <Check className="w-4 h-4" />
              Done ({doneItems.length})
            </h2>
            <div className="space-y-2">
              {doneItems.slice(0, 5).map((item) => (
                <HistoryItemCard key={`${item.id}-${item.actionAt}`} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* Skipped Section */}
        {skippedItems.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-sm font-medium text-ink-muted mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Skipped ({skippedItems.length})
            </h2>
            <div className="space-y-2">
              {skippedItems.slice(0, 5).map((item) => (
                <HistoryItemCard key={`${item.id}-${item.actionAt}`} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* Let Go Section */}
        {letGoItems.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-sm font-medium text-ink-muted mb-3 flex items-center gap-2">
              <X className="w-4 h-4" />
              Let go ({letGoItems.length})
            </h2>
            <div className="space-y-2">
              {letGoItems.slice(0, 5).map((item) => (
                <HistoryItemCard key={`${item.id}-${item.actionAt}`} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* Gentle note */}
        <div className="mt-8 text-center">
          <p className="font-handwritten text-lg text-ink-soft opacity-60">
            you don't need to revisit everything
          </p>
        </div>
      </div>
    </div>
  );
}
