import { useLocation, useNavigate } from "react-router-dom";
import { Home, Sparkles, Clock, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", icon: Home, label: "Queue" },
  { path: "/modes", icon: Sparkles, label: "Modes" },
  { path: "/history", icon: Clock, label: "History" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  // Don't show nav during onboarding or decision flow
  if (location.pathname === "/onboarding" || location.pathname === "/decision") {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 pb-safe-bottom">
      <div className="mx-4 mb-4 rounded-brutalist border-brutalist bg-cream/95 backdrop-blur-sm">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all press-effect",
                  isActive 
                    ? "text-ink" 
                    : "text-ink-soft hover:text-ink-muted"
                )}
              >
                <Icon 
                  className={cn(
                    "w-5 h-5 transition-transform",
                    isActive && "scale-110"
                  )} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={cn(
                  "text-xs font-body transition-opacity",
                  isActive ? "opacity-100" : "opacity-0"
                )}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
