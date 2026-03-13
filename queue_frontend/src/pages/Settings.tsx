import { useQueue } from "@/context/QueueContext";
import { cn } from "@/lib/utils";

const accentColors = [
  { id: "blush", label: "Blush", color: "bg-blush" },
  { id: "sage", label: "Sage", color: "bg-sage" },
  { id: "butter", label: "Butter", color: "bg-butter" },
  { id: "lavender", label: "Lavender", color: "bg-lavender" },
] as const;

const paceOptions = [
  { id: "gentle", label: "Gentle", description: "Take your time" },
  { id: "decisive", label: "Decisive", description: "Quick choices" },
] as const;

export default function SettingsPage() {
  const { settings, updateSettings } = useQueue();

  return (
    <div className="min-h-screen bg-screen-cream pb-32">
      <div className="px-6 pt-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display text-display-md text-ink mb-2">
            Settings
          </h1>
          <p className="text-ink-muted font-body text-sm">
            Make it yours.
          </p>
        </div>

        {/* Accent Color */}
        <section className="mb-10">
          <h2 className="font-display text-sm font-medium text-ink mb-4">
            Accent color
          </h2>
          <div className="flex gap-3">
            {accentColors.map((color) => (
              <button
                key={color.id}
                onClick={() => updateSettings({ accentColor: color.id })}
                className={cn(
                  "w-14 h-14 rounded-brutalist border-2 transition-all press-effect",
                  color.color,
                  settings.accentColor === color.id
                    ? "border-ink scale-110"
                    : "border-transparent hover:scale-105"
                )}
                aria-label={color.label}
              />
            ))}
          </div>
        </section>

        {/* Decision Pace */}
        <section className="mb-10">
          <h2 className="font-display text-sm font-medium text-ink mb-4">
            Decision pace
          </h2>
          <div className="space-y-3">
            {paceOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => updateSettings({ decisionPace: option.id })}
                className={cn(
                  "w-full p-4 rounded-brutalist border-2 text-left transition-all press-effect",
                  settings.decisionPace === option.id
                    ? "border-ink bg-butter"
                    : "border-border-soft bg-card hover:bg-sage/30"
                )}
              >
                <p className="font-display text-base font-medium text-ink">
                  {option.label}
                </p>
                <p className="text-sm text-ink-muted mt-0.5">
                  {option.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Notifications */}
        <section className="mb-10">
          <h2 className="font-display text-sm font-medium text-ink mb-4">
            Gentle reminders
          </h2>
          <button
            onClick={() => updateSettings({ notifications: !settings.notifications })}
            className={cn(
              "w-full p-4 rounded-brutalist border-2 text-left transition-all press-effect",
              settings.notifications
                ? "border-ink bg-butter"
                : "border-border-soft bg-card hover:bg-sage/30"
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-base font-medium text-ink">
                  Notifications
                </p>
                <p className="text-sm text-ink-muted mt-0.5">
                  Occasional, never pushy
                </p>
              </div>
              <div className={cn(
                "w-12 h-7 rounded-pill p-1 transition-colors",
                settings.notifications ? "bg-action-do" : "bg-ink-soft"
              )}>
                <div className={cn(
                  "w-5 h-5 rounded-full bg-cream transition-transform",
                  settings.notifications ? "translate-x-5" : "translate-x-0"
                )} />
              </div>
            </div>
          </button>
        </section>

        {/* Gentle closing note */}
        <div className="mt-12 text-center">
          <p className="font-handwritten text-lg text-ink-soft opacity-60">
            we'll be here when you need us
          </p>
        </div>
      </div>
    </div>
  );
}
