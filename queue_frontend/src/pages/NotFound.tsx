import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ActionButton } from "@/components/ActionButton";
import { Home } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-screen-blush flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-sm">
        {/* Playful 404 */}
        <div className="mb-8">
          <h1 className="font-display text-display-xl text-ink mb-2">404</h1>
          <p className="font-handwritten text-2xl text-ink-muted rotate-scrap-1 inline-block">
            this page wandered off
          </p>
        </div>

        {/* Message */}
        <div className="border-brutalist bg-card rounded-brutalist p-5 mb-8 rotate-scrap-2">
          <p className="font-body text-ink">
            That's okay. Let's get you back somewhere cozy.
          </p>
        </div>

        {/* CTA */}
        <ActionButton
          label="Back to Queue"
          variant="primary"
          icon={Home}
          onClick={() => navigate("/")}
        />
      </div>
    </div>
  );
}
