import { type QueueItem as QueueItemType } from "@/context/QueueContext";
import { Link, Image, ShoppingBag, MapPin, MessageCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

const typeIcons = {
  link: Link,
  reel: Image,
  tweet: MessageCircle,
  product: ShoppingBag,
  place: MapPin,
  note: FileText,
};

const rotationClasses = [
  "rotate-scrap-1",
  "rotate-scrap-2",
  "rotate-scrap-3",
  "rotate-scrap-4",
];

interface QueueItemProps {
  item: QueueItemType;
  index: number;
  variant?: "stack" | "list";
}

export function QueueItemCard({ item, index, variant = "stack" }: QueueItemProps) {
  const Icon = typeIcons[item.type];
  const rotation = rotationClasses[index % rotationClasses.length];
  
  const timeAgo = formatDistanceToNow(item.savedAt, { addSuffix: true });

  if (variant === "stack") {
    return (
      <div
        className={cn(
          "border-brutalist bg-card rounded-brutalist p-4 transition-all hover:scale-[1.02]",
          rotation,
          "cursor-default"
        )}
        style={{
          marginTop: index > 0 ? "-8px" : "0",
          zIndex: 10 - index,
        }}
      >
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-butter flex items-center justify-center">
            <Icon className="w-4 h-4 text-ink-muted" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-sm font-medium text-ink truncate">
              {item.title}
            </h3>
            <p className="text-xs text-ink-soft mt-0.5">
              {item.source && <span className="mr-2">{item.source}</span>}
              <span>{timeAgo}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-brutalist bg-card rounded-brutalist p-4">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sage flex items-center justify-center">
          <Icon className="w-5 h-5 text-ink-muted" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-base font-medium text-ink">
            {item.title}
          </h3>
          {item.preview && (
            <p className="text-sm text-ink-muted mt-1 line-clamp-2">
              {item.preview}
            </p>
          )}
          <p className="text-xs text-ink-soft mt-2">
            {item.source && <span className="mr-2">{item.source}</span>}
            <span>Saved {timeAgo}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
