import { type QueueItem } from "@/context/QueueContext";
import { Link, Image, ShoppingBag, MapPin, MessageCircle, FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

const typeIcons = {
  link: Link,
  reel: Image,
  tweet: MessageCircle,
  product: ShoppingBag,
  place: MapPin,
  note: FileText,
};

const typeLabels = {
  link: "Link",
  reel: "Reel",
  tweet: "Tweet",
  product: "Product",
  place: "Place",
  note: "Note",
};

interface DecisionCardProps {
  item: QueueItem;
  className?: string;
}

export function DecisionCard({ item, className }: DecisionCardProps) {
  const Icon = typeIcons[item.type];
  const timeAgo = formatDistanceToNow(item.savedAt, { addSuffix: true });

  return (
    <div className={cn(
      "border-brutalist bg-card rounded-brutalist p-6 animate-scale-in",
      className
    )}>
      {/* Type badge */}
      <div className="flex items-center gap-2 mb-4">
        <div className="px-3 py-1 rounded-pill bg-butter text-xs font-display font-medium text-ink">
          {typeLabels[item.type]}
        </div>
        {item.source && (
          <div className="px-3 py-1 rounded-pill bg-sage text-xs font-display font-medium text-ink-muted">
            {item.source}
          </div>
        )}
      </div>

      {/* Icon */}
      <div className="w-14 h-14 rounded-brutalist bg-blush flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-ink" />
      </div>

      {/* Content */}
      <h2 className="font-display text-display-md text-ink mb-3">
        {item.title}
      </h2>
      
      {item.preview && (
        <p className="text-ink-muted text-base leading-relaxed mb-4">
          {item.preview}
        </p>
      )}

      {/* Time context */}
      <p className="font-handwritten text-lg text-ink-soft">
        Saved {timeAgo}
      </p>
    </div>
  );
}
